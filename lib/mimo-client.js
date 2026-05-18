/**
 * MiMo API Client
 * Xiaomi MiMo V2.5 API integration via OpenAI-compatible format
 */

const MIMO_API_URL = process.env.MIMO_API_URL || 'https://api.xiaomimimo.com/v1';
const MIMO_API_KEY = process.env.MIMO_API_KEY || '';
const MIMO_MODEL = process.env.MIMO_MODEL || 'MiMo-V2.5';

/**
 * Call MiMo API with OpenAI-compatible format
 * @param {Array} messages - Chat messages
 * @param {Object} options - Additional options
 * @returns {Object} - API response
 */
async function callMiMo(messages, options = {}) {
  const {
    temperature = 0.7,
    max_tokens = 4096,
    stream = false,
  } = options;

  const response = await fetch(`${MIMO_API_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${MIMO_API_KEY}`,
    },
    body: JSON.stringify({
      model: MIMO_MODEL,
      messages,
      temperature,
      max_tokens,
      stream,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`MiMo API Error: ${response.status} - ${error}`);
  }

  return await response.json();
}

/**
 * Get token usage from response
 * @param {Object} response - API response
 * @returns {Object} - Token usage stats
 */
function getTokenUsage(response) {
  return {
    prompt_tokens: response.usage?.prompt_tokens || 0,
    completion_tokens: response.usage?.completion_tokens || 0,
    total_tokens: response.usage?.total_tokens || 0,
  };
}

/**
 * Extract content from response
 * @param {Object} response - API response
 * @returns {string} - Assistant message content
 */
function extractContent(response) {
  return response.choices?.[0]?.message?.content || '';
}

module.exports = {
  callMiMo,
  getTokenUsage,
  extractContent,
  MIMO_MODEL,
};
