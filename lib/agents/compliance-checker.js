/**
 * Agent 4: Compliance Checker
 * Checks for regulatory and industry compliance
 */

const { callMiMo, extractContent, getTokenUsage } = require('../mimo-client');

async function checkCompliance(documentText, extractedInfo) {
  const systemPrompt = `You are a compliance officer specializing in regulatory review.

Check the document against:

1. DATA PRIVACY
   - GDPR compliance (EU)
   - CCPA compliance (California)
   - Data processing agreements
   - Data retention policies

2. INDUSTRY STANDARDS
   - ISO standards
   - SOC 2 requirements
   - Industry-specific regulations

3. GOVERNANCE
   - Corporate governance
   - Anti-corruption clauses
   - Conflict of interest
   - Ethics provisions

4. COMPLIANCE GAPS
   - Missing required clauses
   - Non-compliant terms
   - Recommendations for remediation

Rate each area as: COMPLIANT / PARTIALLY COMPLIANT / NON-COMPLIANT / NOT APPLICABLE`;

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: `Check compliance of this document:\n\nDocument Text:\n${documentText.substring(0, 12000)}\n\nExtracted Information:\n${extractedInfo}` },
  ];

  const response = await callMiMo(messages, { temperature: 0.3, max_tokens: 3500 });
  const content = extractContent(response);
  const usage = getTokenUsage(response);

  return {
    agent: 'compliance_checker',
    content,
    usage,
  };
}

module.exports = { checkCompliance };
