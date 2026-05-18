/**
 * Agent 6: Report Writer
 * Generates comprehensive final report from all agent outputs
 */

const { callMiMo, extractContent, getTokenUsage } = require('../mimo-client');

async function generateReport(documentText, agentOutputs) {
  const systemPrompt = `You are a senior document analyst writing a comprehensive analysis report.

Create a professional, well-structured report with:

## REPORT STRUCTURE

### 1. EXECUTIVE SUMMARY
- Document overview (2-3 sentences)
- Key findings
- Overall risk assessment (1-10)
- Recommended actions

### 2. DOCUMENT OVERVIEW
- Document type and purpose
- Parties involved
- Key dates and deadlines
- Contract value

### 3. KEY FINDINGS
- From extraction analysis
- From legal analysis
- From financial analysis
- From compliance check

### 4. RISK ASSESSMENT
- Critical risks (red)
- Moderate risks (yellow)
- Low risks (green)
- Mitigation strategies

### 5. RECOMMENDATIONS
- Immediate actions required
- Negotiation points
- Compliance improvements
- Monitoring requirements

### 6. APPENDIX
- Token usage summary
- Analysis methodology

Format in clean markdown. Be professional but accessible.`;

  const agentSummaries = agentOutputs.map(a => 
    `### ${a.agent.toUpperCase()} OUTPUT:\n${a.content}\n---`
  ).join('\n\n');

  const messages = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: `Generate a comprehensive analysis report based on these agent outputs:\n\n${agentSummaries}\n\nOriginal Document (first 5000 chars):\n${documentText.substring(0, 5000)}` },
  ];

  const response = await callMiMo(messages, { temperature: 0.5, max_tokens: 5000 });
  const content = extractContent(response);
  const usage = getTokenUsage(response);

  return {
    agent: 'report_writer',
    content,
    usage,
  };
}

module.exports = { generateReport };
