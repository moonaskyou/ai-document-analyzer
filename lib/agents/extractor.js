/**
 * Agent 1: Document Extractor
 * Extracts key information from raw document text
 */

const { callMiMo, extractContent, getTokenUsage } = require('../mimo-client');

async function extractDocument(documentText) {
  const systemPrompt = `You are a document extraction specialist. Your task is to extract ALL key information from the document provided.

Extract the following:
1. DOCUMENT TYPE (contract, report, invoice, legal, etc.)
2. PARTIES involved (names, roles, companies)
3. KEY DATES (signing, effective, expiration, deadlines)
4. FINANCIAL TERMS (amounts, currencies, payment terms)
5. KEY CLAUSES (obligations, rights, restrictions)
6. DEFINITIONS (defined terms in the document)
7. REFERENCES (other documents, laws, regulations mentioned)

Output as structured JSON with these categories. Be thorough and precise.`;

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: `Extract all key information from this document:\n\n${documentText.substring(0, 15000)}` },
  ];

  const response = await callMiMo(messages, { temperature: 0.3, max_tokens: 3000 });
  const content = extractContent(response);
  const usage = getTokenUsage(response);

  return {
    agent: 'extractor',
    content,
    usage,
  };
}

module.exports = { extractDocument };
