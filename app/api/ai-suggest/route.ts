import { NextRequest } from 'next/server';

const OPENAI_URL = 'https://api.openai.com/v1/chat/completions';
const TIMEOUT_MS = 15_000;

const MOCK_RESPONSES: Record<string, string> = {
  financialSituation:
    'I am currently facing significant financial hardship due to a combination of unexpected medical expenses and the loss of my primary source of income. My monthly obligations — including rent, utilities, and basic necessities — exceed what I am able to cover with my current resources. I have exhausted my savings and have no remaining financial buffer. I am actively seeking employment but have not yet been able to secure stable income. This assistance would provide critical relief while I work toward financial stability.',
  employmentCircumstances:
    'I was previously employed as a full-time worker for several years, during which I maintained a consistent record of attendance and performance. Unfortunately, I was made redundant due to company restructuring and have been unemployed for the past few months. I have been actively applying for positions in my field and attending job-readiness workshops to improve my prospects. Despite my efforts, I have not yet secured new employment. I am committed to returning to the workforce as soon as a suitable opportunity arises.',
  reasonForApplying:
    'I am applying for this financial assistance program because I am currently unable to meet my basic living expenses without support. The loss of my income has placed my household in a vulnerable position, and I am at risk of being unable to pay rent and cover essential costs. I have no other source of support available to me at this time. I believe this program will provide the temporary relief I need to stabilize my situation while I pursue re-employment. I am grateful for the opportunity to apply and will use any assistance responsibly.',
};

export async function POST(request: NextRequest) {
  let body: { field?: string; context?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'unknown', message: 'Invalid request body.' }, { status: 400 });
  }

  const { field = '', context = '' } = body;

  // Mock mode — returns realistic sample text without calling OpenAI.
  // Enable by setting AI_MOCK=true in .env.local (useful when no billing-enabled key is available).
  if (process.env.AI_MOCK === 'true') {
    await new Promise((r) => setTimeout(r, 900)); // simulate network latency
    const suggestion = MOCK_RESPONSES[field] ?? MOCK_RESPONSES.financialSituation;
    return Response.json({ suggestion });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: 'openai_error', message: 'API key not configured.' },
      { status: 500 }
    );
  }

  const fieldLabels: Record<string, string> = {
    financialSituation: 'Current Financial Situation',
    employmentCircumstances: 'Employment Circumstances',
    reasonForApplying: 'Reason for Applying',
  };
  const fieldLabel = fieldLabels[field] ?? field;

  const systemPrompt = `You are a compassionate assistant helping citizens write sections of a government social support application.
Write in first person, clearly and empathetically. Keep the response concise (3–5 sentences).
Do not include any titles, headings, or labels — just the text for the field.`;

  const userPrompt = context.trim()
    ? `Help me write the "${fieldLabel}" section of my social support application.
Here is what I have so far: "${context}".
Please improve or expand it.`
    : `Help me write the "${fieldLabel}" section of my social support application.
I need to describe my situation clearly for the review committee.`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(OPENAI_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt },
        ],
        max_tokens: 250,
        temperature: 0.7,
      }),
      signal: controller.signal,
    });

    clearTimeout(timer);

    if (!res.ok) {
      const errText = await res.text();
      return Response.json(
        { error: 'openai_error', message: errText },
        { status: 502 }
      );
    }

    const data = await res.json();
    const suggestion = data.choices?.[0]?.message?.content?.trim() ?? '';

    return Response.json({ suggestion });
  } catch (err: unknown) {
    clearTimeout(timer);
    if (err instanceof Error && err.name === 'AbortError') {
      return Response.json({ error: 'timeout' }, { status: 504 });
    }
    const message = err instanceof Error ? err.message : 'Unknown error';
    return Response.json({ error: 'unknown', message }, { status: 500 });
  }
}
