<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/c26a6baf-a899-4450-bee8-616e46673e2f

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Copy `.env.example` to `.env` and set your Stripe keys:
   `STRIPE_SECRET_KEY=your_stripe_secret_key_here`
   `VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here`
3. Run the app:
   `npm run dev`
