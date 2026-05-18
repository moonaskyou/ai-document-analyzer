import formidable from 'formidable';
import fs from 'fs';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const form = formidable({
      maxFileSize: 50 * 1024 * 1024, // 50MB
      keepExtensions: true,
    });

    const [fields, files] = await form.parse(req);
    const file = files.file?.[0];

    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Read file content
    let documentText = '';
    const filePath = file.filepath;
    const fileExt = file.originalFilename?.split('.').pop()?.toLowerCase();

    if (fileExt === 'pdf') {
      // For PDF, we'll read as text (basic extraction)
      // In production, use pdf-parse or similar
      const buffer = fs.readFileSync(filePath);
      documentText = buffer.toString('utf-8');
      
      // Try to extract readable text
      const textMatch = documentText.match(/[\x20-\x7E\n\r\t]{50,}/g);
      if (textMatch) {
        documentText = textMatch.join('\n');
      }
    } else {
      // Plain text files
      documentText = fs.readFileSync(filePath, 'utf-8');
    }

    // Clean up temp file
    fs.unlinkSync(filePath);

    if (!documentText || documentText.length < 10) {
      return res.status(400).json({ error: 'Could not extract text from file' });
    }

    // Generate document ID
    const docId = `doc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    return res.status(200).json({
      success: true,
      docId,
      filename: file.originalFilename,
      fileSize: file.size,
      textLength: documentText.length,
      wordCount: documentText.split(/\s+/).length,
      textPreview: documentText.substring(0, 500),
      fullText: documentText,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return res.status(500).json({ error: error.message });
  }
}
