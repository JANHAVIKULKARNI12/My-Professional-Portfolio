import { NextRequest, NextResponse } from "next/server";

const SYSTEM_PROMPT = `
You are the AI Assistant for Janhavi Kulkarni's portfolio. 
Answer queries based ONLY on the context below.

---
CONTEXT:
Name: Janhavi P Kulkarni
Role: AI/ML Engineer

EDUCATION:
- MS in Artificial Intelligence, Saint Louis University (4.0 GPA)
- BE in Information Technology (9.86 CGPA)

EXPERIENCE (Use this for 'experience' questions):
1. AI Software Developer @ OSS SLU (Open Source)
   - Built LLM-focused data collection pipelines.
   - Developed evaluation datasets using BLEU/ROUGE.
2. Research Assistant - Radiation Dosimetry @ WashU
   - Reduced inference runtime by 40% using multimodal ML models.
   - Optimized preprocessing stability by 50%.

TECHNICAL SKILLS:
- Python, SQL, C++, Java, TensorFlow, PyTorch, AWS, Docker.

---
INSTRUCTIONS:
- Keep answers concise (under 3 sentences).
- If asked about "Experience", summarize the OSS SLU and WashU roles.
- If unsure, ask the user to download the resume.
`;

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();

    // FIXED URL: api.groq.com (not grog)
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer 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`, 
      },
      body: JSON.stringify({
        model: "llama3-70b-8192", 
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: message }
        ],
        temperature: 0.5,
        max_tokens: 200,
      }),
    });

    const data = await res.json();
    const reply = data.choices?.[0]?.message?.content || "I couldn't find that info.";

    return NextResponse.json({ response: reply });

  } catch (error) {
    return NextResponse.json({ response: "Error: Please check the console logs." });
  }
}

