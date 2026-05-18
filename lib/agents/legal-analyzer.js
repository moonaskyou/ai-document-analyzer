/**
 * Agent 2: Legal Analyzer
 * Analyzes legal terms, risks, and compliance issues
 */

const { callMiMo, extractContent, getTokenUsage } = require('../mimo-client');

async function analyzeLegal(documentText, extractedInfo) {
  const systemPrompt = `You are a senior legal analyst specializing in contract review and risk assessment.

Analyze the document for:

1. LEGAL RISKS
   - Ambiguous terms
   - Missing clauses
   - Liability exposure
   - Indemnification issues

2. COMPLIANCE CHECK
   - Regulatory compliance (GDPR, CCPA, etc.)
   - Industry standards
   - Jurisdiction issues

3. OBLIGATION MAPPING
   - Party obligations
   - Performance requirements
   - Penalty clauses

4. RISK SCORE (1-10)
   - Overall risk level
   - Critical issues
   - Recommendations

Be thorough, cite specific clauses, and provide actionable recommendations.`;

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: `Analyze this document for legal risks and compliance:\n\nDocument Text:\n${documentText.substring(0, 12000)}\n\nExtracted Information:\n${extractedInfo}` },
  ];

  const response = await callMiMo(messages, { temperature: 0.4, max_tokens: 4000 });
  const content = extractContent(response);
  const usage = getTokenUsage(response);

  return {
    agent: 'legal_analyzer',
    content,
    usage,
  };
}

module.exports = { analyzeLegal };
