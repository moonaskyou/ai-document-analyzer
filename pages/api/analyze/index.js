import { runPipeline } from '../../lib/pipeline';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { documentText, questions } = req.body;

    if (!documentText || documentText.length < 10) {
      return res.status(400).json({ error: 'Document text is required' });
    }

    // Run the analysis pipeline
    const results = await runPipeline(documentText, questions || []);

    // Generate analysis ID
    const analysisId = `analysis_${Date.now()}`;

    return res.status(200).json({
      success: true,
      analysisId,
      ...results,
    });
  } catch (error) {
    console.error('Analysis error:', error);
    return res.status(500).json({ 
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
    });
  }
}
