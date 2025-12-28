/**
 * This script helps set up Stripe products and prices for the application.
 * Run it once to create the necessary Stripe resources.
 * 
 * Usage: yarn tsx scripts/setup-stripe.ts
 */

import Stripe from 'stripe';
import * as dotenv from 'dotenv';

dotenv.config();

if (!process.env.STRIPE_SECRET_KEY) {
  console.error('Error: STRIPE_SECRET_KEY not found in .env file');
  process.exit(1);
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2025-11-17.clover',
  typescript: true,
});

async function setupStripe() {
  console.log('Setting up Stripe products and prices...');
  console.log();

  try {
    // Check if products already exist
    const existingProducts = await stripe.products.list({ limit: 10 });
    const productNames = existingProducts.data.map((p) => p.name);

    console.log('Existing products:', productNames.join(', ') || 'None');
    console.log();

    // Create Starter Plan
    let starterPriceId = '';
    if (!productNames.includes('Starter Plan')) {
      console.log('Creating Starter Plan...');
      const starterProduct = await stripe.products.create({
        name: 'Starter Plan',
        description: '5 pitch deck analyses per month with basic scoring',
      });

      const starterPrice = await stripe.prices.create({
        product: starterProduct.id,
        unit_amount: 1900, // $19.00
        currency: 'usd',
        recurring: { interval: 'month' },
      });
      starterPriceId = starterPrice.id;
      console.log(`✓ Starter Plan created: ${starterPriceId}`);
    } else {
      const product = existingProducts.data.find((p) => p.name === 'Starter Plan');
      if (product) {
        const prices = await stripe.prices.list({ product: product.id });
        starterPriceId = prices.data[0]?.id || '';
        console.log(`✓ Starter Plan exists: ${starterPriceId}`);
      }
    }

    // Create Professional Plan
    let professionalPriceId = '';
    if (!productNames.includes('Professional Plan')) {
      console.log('Creating Professional Plan...');
      const professionalProduct = await stripe.products.create({
        name: 'Professional Plan',
        description: '15 pitch deck analyses per month with detailed breakdown',
      });

      const professionalPrice = await stripe.prices.create({
        product: professionalProduct.id,
        unit_amount: 4900, // $49.00
        currency: 'usd',
        recurring: { interval: 'month' },
      });
      professionalPriceId = professionalPrice.id;
      console.log(`✓ Professional Plan created: ${professionalPriceId}`);
    } else {
      const product = existingProducts.data.find((p) => p.name === 'Professional Plan');
      if (product) {
        const prices = await stripe.prices.list({ product: product.id });
        professionalPriceId = prices.data[0]?.id || '';
        console.log(`✓ Professional Plan exists: ${professionalPriceId}`);
      }
    }

    // Create Premium Plan
    let premiumPriceId = '';
    if (!productNames.includes('Premium Plan')) {
      console.log('Creating Premium Plan...');
      const premiumProduct = await stripe.products.create({
        name: 'Premium Plan',
        description: 'Unlimited analyses with expert-level insights',
      });

      const premiumPrice = await stripe.prices.create({
        product: premiumProduct.id,
        unit_amount: 9900, // $99.00
        currency: 'usd',
        recurring: { interval: 'month' },
      });
      premiumPriceId = premiumPrice.id;
      console.log(`✓ Premium Plan created: ${premiumPriceId}`);
    } else {
      const product = existingProducts.data.find((p) => p.name === 'Premium Plan');
      if (product) {
        const prices = await stripe.prices.list({ product: product.id });
        premiumPriceId = prices.data[0]?.id || '';
        console.log(`✓ Premium Plan exists: ${premiumPriceId}`);
      }
    }

    console.log();
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✓ Stripe setup complete!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log();
    console.log('Add these to your .env file:');
    console.log();
    console.log(`STRIPE_STARTER_PRICE_ID=${starterPriceId}`);
    console.log(`STRIPE_PROFESSIONAL_PRICE_ID=${professionalPriceId}`);
    console.log(`STRIPE_PREMIUM_PRICE_ID=${premiumPriceId}`);
    console.log();
  } catch (error: any) {
    console.error('Error setting up Stripe:', error?.message);
    process.exit(1);
  }
}

setupStripe();
