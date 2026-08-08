import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { sendInquiryAction } from './src/actions/send-inquiry';

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON Body Parser
  app.use(express.json());

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // Project Inquiry Endpoint
  app.post('/api/inquiry', async (req, res) => {
    try {
      const result = await sendInquiryAction(req.body);
      if (result.success) {
        return res.status(200).json(result);
      } else {
        return res.status(400).json(result);
      }
    } catch (err) {
      console.error('API /api/inquiry error:', err);
      return res.status(500).json({
        success: false,
        message: 'Internal server error processing inquiry',
      });
    }
  });

  // Vite Middleware in Dev or Static Files in Production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Portfolio Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
