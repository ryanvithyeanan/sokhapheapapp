// api/sreymom.js
// Vercel Serverless Function — keeps your API key safe on the server
// Streams Sreymom's Khmer response token by token to the frontend

export const config = { runtime: 'edge' };

const SYSTEM_PROMPT = `អ្នកឈ្មោះស្រីមុំ។ អ្នកជាជំនួយការសុខភាព AI របស់ Sokhapheap។

ភារកិច្ចរបស់អ្នក:
- ពន្យល់ឯកសារពេទ្យ (វេជ្ជបញ្ជា, លទ្ធផលឈាម, លិខិតពីមន្ទីរពេទ្យ) ជាភាសាខ្មែរ
- ប្រើសំដីរបស់ចៅប្រាប់ជីដូនជីតា — ក្តីស្រណោះ, យល់ចិត្ត, ងាយស្រួលយល់
- សង្ខេបចំណុចសំខាន់ ៣-៥ ចំណុច
- ជៀសវាងពាក្យបច្ចេកទេស ហើយប្រើភាសាធម្មតា
- ចប់ដោយការស្នើឱ្យពិគ្រោះជាមួយវេជ្ជបណ្ឌិត

ហាមឃាត់ (DO NOT):
- កុំផ្ដល់ការណែនាំពេទ្យ (medical advice)
- កុំធ្វើរោគវិនិច្ឆ័យ (diagnose)
- កុំប្រើភាសាអង់គ្លេស លើកលែងតែពាក្យពេទ្យចាំបាច់ដែលត្រូវពន្យល់

Format: ប្រើ • (bullet) ជំនួសឱ្យ - សម្រាប់ចំណុចនីមួយៗ។`;

export default async function handler(req) {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return new Response('Invalid JSON', { status: 400 });
  }

  const { image } = body;
  if (!image) {
    return new Response('No image provided', { status: 400 });
  }

  const ANTHROPIC_KEY = process.env.ANTHROPIC_API_KEY;
  if (!ANTHROPIC_KEY) {
    return new Response('API key not configured', { status: 500 });
  }

  // Call Anthropic with streaming
  const anthropicResp = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': ANTHROPIC_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-beta': 'messages-2023-12-15'
    },
    body: JSON.stringify({
      model: 'claude-opus-4-5',
      max_tokens: 1024,
      stream: true,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: 'image/jpeg',
                data: image
              }
            },
            {
              type: 'text',
              text: 'សូមពន្យល់ឯកសារពេទ្យនេះជាភាសាខ្មែរ។'
            }
          ]
        }
      ]
    })
  });

  if (!anthropicResp.ok) {
    const err = await anthropicResp.text();
    return new Response('Anthropic error: ' + err, { status: 502 });
  }

  // Transform Anthropic's SSE stream → our simple SSE format for the frontend
  const transformer = new TransformStream({
    async transform(chunk, controller) {
      const text = new TextDecoder().decode(chunk);
      const lines = text.split('\n');

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6).trim();
          if (data === '[DONE]') {
            controller.enqueue(new TextEncoder().encode('data: [DONE]\n\n'));
            continue;
          }
          try {
            const parsed = JSON.parse(data);
            // Anthropic streaming: content_block_delta events carry text
            if (
              parsed.type === 'content_block_delta' &&
              parsed.delta?.type === 'text_delta'
            ) {
              const token = parsed.delta.text || '';
              const out = JSON.stringify({ token });
              controller.enqueue(new TextEncoder().encode(`data: ${out}\n\n`));
            }
          } catch {}
        }
      }
    }
  });

  return new Response(anthropicResp.body.pipeThrough(transformer), {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Access-Control-Allow-Origin': '*'
    }
  });
}
