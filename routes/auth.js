const express = require('express');
const router = express.Router();
const OpenAI = require('openai');       // Correct CommonJS import
const { toFile } = require('openai');   // Correct destructure
const { createReadStream } = require('fs');
const { resolve } = require('path');
const fetch = require('node-fetch');
const fs = require('fs');

const openai = new OpenAI({
  apiKey: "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"
});

// Helper to download image URL to a local temp file
async function downloadImage(url, filepath) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to download image: ${response.statusText}`);
  const buffer = await response.buffer();
  fs.writeFileSync(filepath, buffer);
}

router.post('/create', async (req, res) => {
  try {
    const { prompt, imageUrl } = req.body;

    if (!prompt || !imageUrl) {
      return res.status(400).json({ error: "prompt and imageUrl are required" });
    }

    // Download image to a temporary file
    const tempPath = resolve(__dirname, 'temp_input.png'); // temp PNG
    await downloadImage(imageUrl, tempPath);

    // Use toFile to ensure correct mimetype for OpenAI
    const file = await toFile(
      createReadStream(tempPath),
      null,
      { type: 'image/png' }
    );

    // Send request to OpenAI images.edit
    const result = await openai.images.edit({
      model: 'gpt-image-1',
      image: file,
      prompt,
      n: 1,
      size: '1024x1024'
    });

    // Convert base64 response to buffer
    const editedBase64 = result.data[0].b64_json;
    const editedBuffer = Buffer.from(editedBase64, 'base64');

    // Send edited image as PNG
    res.setHeader('Content-Type', 'image/png');
    res.send(editedBuffer);

    // Delete temp file
    fs.unlinkSync(tempPath);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
