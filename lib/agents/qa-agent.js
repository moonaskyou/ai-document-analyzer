/**
 * Agent 5: Q&A Agent
 * Answers questions about the document
 */

const { callMiMo, extractContent, getTokenUsage } = require('../mimo-client');

async function answerQuestions(documentText, questions) {
  const systemPrompt = `You are a document Q&A specialist. Answer questions about the document accurately and cite specific sections.

Rules:
1. Only answer based on the document content
2. Quote relevant sections when possible
3. If information is not in the document, say "Not found in document"
4. Be precise and factual
5. For ambiguous questions, provide both interpretations`;

  const questionsList = Array.isArray(questions) ? questions : [questions];
  const questionsText = questionsList.map((q, i) => `${i + 1}. ${q}`).join('\n');

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: `Answer these questions about the document:\n\n${questionsText}\n\nDocument Text:\n${documentText.substring(0, 15000)}` },
  ];

  const response = await callMiMo(messages, { temperature: 0.3, max_tokens: 3000 });
  const content = extractContent(response);
  const usage = getTokenUsage(response);

  return {
    agent: 'qa_agent',
    content,
    usage,
  };
}

module.exports = { answerQuestions };
