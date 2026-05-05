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
   `STRIPE_SECRET_KEY=sk_test_51TTm3EHLNA4VkOjwKq8fabF7LHitj9IHHkEr7aLjjcFZoD0iaRJodKttOWQYPMWKpzxCqMIe5VmxMkagXh1CXnb400AU4BMqh6`
   `VITE_STRIPE_PUBLISHABLE_KEY=pk_test_51TTm3EHLNA4VkOjwUNcFMFf6vLW0l3BlLXKO8APRmyPdf9mSdQXjKMpfqS9TLCpwe8vMqwoxBWFIqRS47s2rdTKD00uaeRVVtf`
3. Run the app:
   `npm run dev`
