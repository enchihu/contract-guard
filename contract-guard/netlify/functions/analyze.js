exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const { contract } = JSON.parse(event.body || "{}");

  if (!contract || contract.trim().length < 50) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Contract text too short." }),
    };
  }

  const SYSTEM_PROMPT = `You are a legal assistant specializing in freelance contracts. Analyze the provided contract and return a strictly structured JSON object.

Format:
{
  "overall_risk": "high" | "medium" | "low",
  "plain_english_summary": "A clear, 2-3 sentence summary of the contract's overall fairness for a freelancer.",
  "score": <integer 0-100, where 100 is perfectly safe for freelancer>,
  "clauses": [
    {
      "category": "payment" | "IP" | "termination" | "other",
      "title": "Short clause name",
      "summary": "Brief plain-English explanation of the clause.",
      "risk": "high" | "medium" | "low",
      "flag": "Specific reason why this might harm the freelancer, or null if safe."
    }
  ]
}

Rules:
- Focus especially on payment terms and IP ownership — these hurt freelancers most.
- Use plain, direct language. No legal jargon.
- If a section is missing or not found, omit it from clauses array.
- Do not include any text outside the JSON block.`;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o",
        response_format: { type: "json_object" },
        max_tokens: 1200,
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          {
            role: "user",
            content: `Analyze this freelance contract:\n\n${contract.slice(0, 8000)}`,
          },
        ],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: data.error?.message || "OpenAI error" }),
      };
    }

    const result = JSON.parse(data.choices[0].message.content);
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(result),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Server error: " + err.message }),
    };
  }
};
