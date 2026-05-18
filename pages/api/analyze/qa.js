import { callMiMo, extractContent, getTokenUsage } from '../../../lib/mimo-client';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { documentText, question } = req.body;

    if (!documentText || !question) {
      return res.status(400).json({ error: 'Document text and question are required' });
    }

    const systemPrompt = `You are a document Q&A specialist. Answer the question based ONLY on the document provided. Quote relevant sections. If the answer is not in the document, say "This information is not found in the document."`;

    const messages = [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `Document:\n${documentText.substring(0, 15000)}\n\nQuestion: ${question}` },
    ];

    const response = await callMiMo(messages, { temperature: 0.3, max_tokens: 2000 });
    const answer = extractContent(response);
    const usage = getTokenUsage(response);

    return res.status(200).json({
      success: true,
      question,
      answer,
      tokenUsage: usage,
    });
  } catch (error) {
    console.error('Q&A error:', error);
    return res.status(500).json({ error: error.message });
  }
}
