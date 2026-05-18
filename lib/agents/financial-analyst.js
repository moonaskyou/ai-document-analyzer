/**
 * Agent 3: Financial Analyst
 * Analyzes financial terms, amounts, and implications
 */

const { callMiMo, extractContent, getTokenUsage } = require('../mimo-client');

async function analyzeFinancial(documentText, extractedInfo) {
  const systemPrompt = `You are a financial analyst specializing in document financial analysis.

Analyze all financial aspects:

1. MONETARY TERMS
   - All amounts and currencies
   - Payment schedules
   - Penalties and bonuses
   - Interest rates

2. COST ANALYSIS
   - Total contract value
   - Hidden costs
   - Payment risks
   - Currency risks

3. FINANCIAL OBLIGATIONS
   - Who pays what
   - When payments are due
   - Conditions for payment
   - Escrow arrangements

4. FINANCIAL RISK ASSESSMENT
   - Payment default risk
   - Cost overrun risk
   - Financial recommendations

Be precise with numbers. Flag any unusual or risky financial terms.`;

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: `Analyze the financial terms in this document:\n\nDocument Text:\n${documentText.substring(0, 12000)}\n\nExtracted Information:\n${extractedInfo}` },
  ];

  const response = await callMiMo(messages, { temperature: 0.3, max_tokens: 3500 });
  const content = extractContent(response);
  const usage = getTokenUsage(response);

  return {
    agent: 'financial_analyst',
    content,
    usage,
  };
}

module.exports = { analyzeFinancial };
