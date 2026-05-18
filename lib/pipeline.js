/**
 * Analysis Pipeline Orchestrator
 * Coordinates all 6 agents for comprehensive document analysis
 */

const { extractDocument } = require('./extractor');
const { analyzeLegal } = require('./legal-analyzer');
const { analyzeFinancial } = require('./financial-analyst');
const { checkCompliance } = require('./compliance-checker');
const { answerQuestions } = require('./qa-agent');
const { generateReport } = require('./report-writer');

/**
 * Run the full analysis pipeline
 * @param {string} documentText - Raw document text
 * @param {Array} questions - Optional Q&A questions
 * @returns {Object} - Complete analysis results
 */
async function runPipeline(documentText, questions = []) {
  const startTime = Date.now();
  const results = {
    document: {
      length: documentText.length,
      wordCount: documentText.split(/\s+/).length,
    },
    agents: {},
    tokenUsage: {
      total: 0,
      byAgent: {},
    },
    timing: {},
  };

  // Step 1: Document Extraction (parallel start)
  console.log('[Pipeline] Step 1: Document Extraction...');
  const extractStart = Date.now();
  const extraction = await extractDocument(documentText);
  results.agents.extraction = extraction;
  results.tokenUsage.byAgent.extractor = extraction.usage.total_tokens;
  results.tokenUsage.total += extraction.usage.total_tokens;
  results.timing.extractor = Date.now() - extractStart;

  // Step 2: Run parallel analyses (Legal, Financial, Compliance)
  console.log('[Pipeline] Step 2: Parallel Analysis (Legal, Financial, Compliance)...');
  const parallelStart = Date.now();
  
  const [legalResult, financialResult, complianceResult] = await Promise.all([
    analyzeLegal(documentText, extraction.content),
    analyzeFinancial(documentText, extraction.content),
    checkCompliance(documentText, extraction.content),
  ]);

  results.agents.legal = legalResult;
  results.agents.financial = financialResult;
  results.agents.compliance = complianceResult;

  results.tokenUsage.byAgent.legal = legalResult.usage.total_tokens;
  results.tokenUsage.byAgent.financial = financialResult.usage.total_tokens;
  results.tokenUsage.byAgent.compliance = complianceResult.usage.total_tokens;
  results.tokenUsage.total += legalResult.usage.total_tokens;
  results.tokenUsage.total += financialResult.usage.total_tokens;
  results.tokenUsage.total += complianceResult.usage.total_tokens;

  results.timing.parallel = Date.now() - parallelStart;

  // Step 3: Q&A (if questions provided)
  if (questions.length > 0) {
    console.log('[Pipeline] Step 3: Q&A Processing...');
    const qaStart = Date.now();
    const qaResult = await answerQuestions(documentText, questions);
    results.agents.qa = qaResult;
    results.tokenUsage.byAgent.qa = qaResult.usage.total_tokens;
    results.tokenUsage.total += qaResult.usage.total_tokens;
    results.timing.qa = Date.now() - qaStart;
  }

  // Step 4: Generate Final Report
  console.log('[Pipeline] Step 4: Report Generation...');
  const reportStart = Date.now();
  const agentOutputs = [
    extraction,
    legalResult,
    financialResult,
    complianceResult,
    ...(results.agents.qa ? [results.agents.qa] : []),
  ];
  const report = await generateReport(documentText, agentOutputs);
  results.agents.report = report;
  results.tokenUsage.byAgent.report = report.usage.total_tokens;
  results.tokenUsage.total += report.usage.total_tokens;
  results.timing.report = Date.now() - reportStart;

  // Final stats
  results.timing.total = Date.now() - startTime;
  results.agentCount = Object.keys(results.agents).length;

  console.log(`[Pipeline] Complete! Total tokens: ${results.tokenUsage.total}, Time: ${results.timing.total}ms`);

  return results;
}

module.exports = { runPipeline };
