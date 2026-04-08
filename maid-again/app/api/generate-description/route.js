export async function POST(request) {
  const { brand, color, size, style, material, condition } = await request.json();

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY || '',
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 300,
        messages: [{
          role: 'user',
          content: `Write a 2-3 sentence sales description for a used bridesmaid dress listing. Keep it warm, helpful, and concise. Brand: ${brand || 'Unknown'}, Color: ${color || 'Not specified'}, Size: ${size || 'Not specified'}, Style: ${style || 'Not specified'}, Material: ${material || 'Not specified'}, Condition: ${condition || 'Not specified'}. Only output the description, nothing else.`
        }]
      })
    });

    const data = await response.json();
    const text = data.content?.[0]?.text || '';
    return Response.json({ description: text });
  } catch (error) {
    return Response.json({ description: '', error: 'Failed to generate' }, { status: 500 });
  }
}
