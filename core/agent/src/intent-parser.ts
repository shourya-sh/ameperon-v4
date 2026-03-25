// =============================================================================
// Agent Intent Parser — uses Gemini to convert natural language → structured intent
//
// The LLM is ONLY used here. Its output is a structured AgentIntent object,
// never a final circuit. The Circuit Engine handles all construction.
// =============================================================================

import type { AgentIntent } from "@amperon/schema";

// ---------------------------------------------------------------------------
// Gemini API interaction
// ---------------------------------------------------------------------------

interface GeminiResponse {
  candidates?: { content?: { parts?: { text?: string }[] } }[];
}

const SYSTEM_PROMPT = `You are a circuit design intent parser. Given a natural language description of a circuit, extract structured intent.

You MUST respond with ONLY valid JSON matching this schema:
{
  "intent": string,       // one of: "led_circuit", "voltage_divider", "buck_converter"
  "parameters": {         // key-value pairs of numeric/string parameters
    "input_voltage": number,
    "output_voltage": number,
    // ... other relevant parameters
  },
  "constraints": string[] // e.g. ["overcurrent_protection", "low_noise"]
}

Rules:
- "intent" must be one of the supported circuit types
- Extract ALL numeric parameters mentioned (voltages, currents, resistances)
- Extract constraints like "overcurrent protection", "low noise", "high efficiency"
- If a parameter is not specified, do NOT include it
- Respond with ONLY the JSON object, no markdown, no explanation`;

export async function parseIntent(
  prompt: string,
  apiKey: string
): Promise<AgentIntent> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

  const body = {
    contents: [
      {
        parts: [
          { text: SYSTEM_PROMPT },
          { text: `User request: "${prompt}"` },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.1,
      maxOutputTokens: 512,
    },
  };

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Gemini API error (${response.status}): ${errorText}`);
  }

  const data = (await response.json()) as GeminiResponse;
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

  if (!text) {
    throw new Error("Empty response from Gemini");
  }

  // Parse JSON — strip any markdown fences the model might add
  const cleaned = text.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
  const parsed = JSON.parse(cleaned);

  return {
    intent: parsed.intent,
    parameters: parsed.parameters ?? {},
    constraints: parsed.constraints ?? [],
    rawPrompt: prompt,
  };
}

// ---------------------------------------------------------------------------
// Fallback: keyword-based intent parsing (no API needed)
// ---------------------------------------------------------------------------

export function parseIntentLocal(prompt: string): AgentIntent {
  const lower = prompt.toLowerCase();
  const parameters: Record<string, number | string> = {};
  const constraints: string[] = [];

  // Extract voltages
  const voltageMatches = lower.match(/(\d+(?:\.\d+)?)\s*v/g);
  if (voltageMatches) {
    const voltages = voltageMatches.map((m) => parseFloat(m));
    if (voltages.length >= 2) {
      parameters.input_voltage = Math.max(...voltages);
      parameters.output_voltage = Math.min(...voltages);
    } else if (voltages.length === 1) {
      parameters.input_voltage = voltages[0];
    }
  }

  // Extract current
  const currentMatch = lower.match(/(\d+(?:\.\d+)?)\s*(?:m)?a\b/);
  if (currentMatch) {
    let current = parseFloat(currentMatch[1]);
    if (lower.includes("ma")) current /= 1000;
    parameters.output_current = current;
  }

  // Extract constraints
  if (lower.includes("overcurrent") || lower.includes("over-current")) {
    constraints.push("overcurrent_protection");
  }
  if (lower.includes("low noise") || lower.includes("low-noise")) {
    constraints.push("low_noise");
  }

  // Detect intent
  let intent = "led_circuit";
  if (lower.includes("buck") || (lower.includes("converter") && lower.includes("step down"))) {
    intent = "buck_converter";
  } else if (lower.includes("divider") || lower.includes("voltage divid")) {
    intent = "voltage_divider";
  } else if (lower.includes("led") || lower.includes("light")) {
    intent = "led_circuit";
  } else if (lower.includes("boost")) {
    intent = "boost_converter";
  } else if (lower.includes("ldo") || lower.includes("regulator")) {
    intent = "voltage_regulator";
  }

  return {
    intent,
    parameters,
    constraints,
    rawPrompt: prompt,
  };
}
