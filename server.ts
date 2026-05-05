import express from 'express';
import { createServer as createViteServer } from 'vite';
import Stripe from 'stripe';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

console.log('Stripe env loaded:', Boolean(process.env.STRIPE_SECRET_KEY));

let stripeClient: Stripe | null = null;

function getStripe() {
  if (!stripeClient) {
    const key = process.env.STRIPE_SECRET_KEY?.trim();
    if (!key) {
      throw new Error('STRIPE_SECRET_KEY is not set in environment variables');
    }
    stripeClient = new Stripe(key, {
      apiVersion: '2022-11-15',
      typescript: true,
    });
  }
  return stripeClient;
}

async function startServer() {
  const app = express();
  const basePort = process.env.PORT ? Number(process.env.PORT) : 3000;

  app.use(express.json());

  // API Route for Stripe Checkout
  app.post('/api/create-checkout-session', async (req, res) => {
    console.log('Incoming checkout request:', req.body);
    try {
      const { serviceName, amount, customerEmail, customerName } = req.body;
      const parsedAmount = Number(amount);
      const origin = (req.headers.origin || `http://${req.headers.host}` || 'http://localhost:3000').replace(/\/$/, '');

      if (!serviceName || !parsedAmount || Number.isNaN(parsedAmount) || parsedAmount <= 0) {
        console.error('Missing or invalid required fields:', { serviceName, amount, parsedAmount });
        return res.status(400).json({ error: 'Missing or invalid service name or amount' });
      }

      const stripe = getStripe();
      console.log('Stripe initialized, creating session...');

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        line_items: [
          {
            price_data: {
              currency: 'usd',
              product_data: {
                name: serviceName,
                description: `Massage session for ${customerName || 'guest'}`,
              },
              unit_amount: Math.round(parsedAmount * 100), // convert to cents
            },
            quantity: 1,
          },
        ],
        mode: 'payment',
        customer_email: customerEmail || undefined,
        success_url: `${origin}/api/payment-success`,
        cancel_url: `${origin}/api/payment-cancel`,
      });

      console.log('Session created successfully:', session.url);
      res.json({ url: session.url });
    } catch (error: any) {
      console.error('Stripe Server Error:', error);
      res.status(500).json({ error: error.message });
    }
  });

  // Helper route to handle success in iframe environment
  app.get('/api/payment-success', (req, res) => {
    res.send(`
      <html>
        <body style="font-family: sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; background: #f8f9f8;">
          <div style="text-align: center; background: white; padding: 40px; border-radius: 20px; shadow: 0 10px 30px rgba(0,0,0,0.05); border: 1px border #eee;">
            <h2 style="color: #4A5D4A;">Payment Successful!</h2>
            <p style="color: #666;">Syncing your appointment...</p>
            <script>
              if (window.opener) {
                window.opener.postMessage({ type: 'STRIPE_PAYMENT_SUCCESS' }, '*');
                window.close();
              } else {
                window.location.href = '/?success=true';
              }
            </script>
          </div>
        </body>
      </html>
    `);
  });

  // Helper route to handle cancellation
  app.get('/api/payment-cancel', (req, res) => {
    res.send(`
      <html>
        <body style="font-family: sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; background: #fffcfc;">
          <div style="text-align: center;">
            <h2>Payment Canceled</h2>
            <p>You can close this window now.</p>
            <script>
              if (window.opener) {
                window.opener.postMessage({ type: 'STRIPE_PAYMENT_CANCEL' }, '*');
                window.close();
              } else {
                window.location.href = '/?canceled=true';
              }
            </script>
          </div>
        </body>
      </html>
    `);
  });

  // Vite middleware for development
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

  const startListening = (port: number) => {
    const server = app.listen(port, '0.0.0.0', () => {
      console.log(`Server running on http://localhost:${port}`);
      if (process.env.STRIPE_SECRET_KEY) {
        console.log('STRIPE_SECRET_KEY is detected in environment.');
      } else {
        console.warn('STRIPE_SECRET_KEY is NOT detected. Stripe payments will fail.');
      }
    });

    server.on('error', (error: any) => {
      if (error.code === 'EADDRINUSE') {
        const nextPort = port + 1;
        console.warn(`Port ${port} is in use, trying port ${nextPort}...`);
        startListening(nextPort);
      } else {
        throw error;
      }
    });
  };

  startListening(basePort);
}

// For Vercel serverless functions
export default app;

// For local development
if (import.meta.url === `file://${process.argv[1]}`) {
  startServer();
}
