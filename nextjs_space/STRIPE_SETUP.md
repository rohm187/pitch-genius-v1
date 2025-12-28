# Stripe Setup Guide for Production

## Current Status
✅ Stripe Test Mode Configured
✅ Products & Prices Created in Stripe
✅ Checkout Flow Implemented
✅ Webhook Handler Created

## Production Deployment Checklist

### 1. Switch to Live Mode
In your Stripe Dashboard (https://dashboard.stripe.com):
- Toggle from "Test mode" to "Live mode" in the top-right corner
- Navigate to Developers → API keys
- Copy your **Live** publishable key and secret key

### 2. Update Environment Variables
Replace test keys with live keys in your production environment:

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
```

### 3. Update Pricing (Already Done)
The following price updates have been implemented:
- **Starter**: $19/month (was $29) - 5 analyses/month
- **Professional**: $49/month (was $79) - 15 analyses/month
- **Premium**: $99/month (was $199) - Unlimited analyses

### 4. Create Live Products & Prices
Run the setup script to create products in live mode:

```bash
cd nextjs_space
yarn tsx scripts/setup-stripe.ts
```

This will output new Price IDs. Update your .env:

```env
STRIPE_STARTER_PRICE_ID=price_...
STRIPE_PROFESSIONAL_PRICE_ID=price_...
STRIPE_PREMIUM_PRICE_ID=price_...
```

### 5. Configure Webhook Endpoint

#### Option A: Via Stripe Dashboard (Recommended)
1. Go to Developers → Webhooks
2. Click "+ Add endpoint"
3. Enter your production URL: `https://your-domain.com/api/stripe/webhook`
4. Select events to listen for:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
5. Copy the "Signing secret" (starts with `whsec_`)
6. Add to your production environment:

```env
STRIPE_WEBHOOK_SECRET=whsec_...
```

#### Option B: Via Stripe CLI (For Testing)
```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

### 6. Test the Integration

Before going live, test with Stripe's test cards:

**Successful Payment:**
- Card: `4242 4242 4242 4242`
- Date: Any future date
- CVC: Any 3 digits
- ZIP: Any 5 digits

**Payment Requires Authentication:**
- Card: `4000 0025 0000 3155`

**Payment Declined:**
- Card: `4000 0000 0000 0002`

### 7. Monitor Webhooks

After deployment, verify webhooks are working:
1. Go to Developers → Webhooks in Stripe Dashboard
2. Click on your endpoint
3. Monitor "Recent events" for successful deliveries
4. Check "Failed attempts" for any errors

### 8. Security Best Practices

✅ **Already Implemented:**
- Webhook signature verification
- Server-side price validation
- Secure session handling
- HTTPS required for webhooks

⚠️ **Additional Recommendations:**
- Enable Stripe Radar for fraud detection
- Set up email notifications for failed payments
- Configure invoice settings in Stripe Dashboard
- Enable customer portal for subscription management

## Current Price Structure

### Starter Plan - $19/month
- 5 pitch deck analyses per month
- Basic scoring (1-100)
- General optimization suggestions
- Email support
- 48-hour turnaround

### Professional Plan - $49/month (Most Popular)
- 15 pitch deck analyses per month
- Detailed scoring with breakdown by category
- Advanced optimization suggestions
- Priority email support
- 24-hour turnaround
- Improvement tracking

### Premium Plan - $99/month
- Unlimited pitch deck analyses
- Comprehensive scoring breakdown
- Expert-level optimization suggestions
- Priority support (email & chat)
- Same-day turnaround
- Investor Presentation Masterclass
- Monthly strategy call (coming soon)

## Subscription Management Features

✅ **Implemented:**
- Create subscription on checkout
- Track usage (analyses used vs. limit)
- Reset monthly counters on invoice payment
- Handle subscription cancellations
- Enforce tier limits

🚧 **To Implement (Optional):**
- Upgrade/downgrade flow
- Proration handling
- Customer portal integration
- Dunning management (failed payments)
- Annual billing option

## Support & Troubleshooting

### Common Issues:

**Webhook not receiving events:**
- Verify webhook URL is correct and publicly accessible
- Check webhook signing secret is set correctly
- Ensure events are selected in Stripe Dashboard
- Review webhook logs in Stripe Dashboard

**Subscription not created:**
- Check Stripe logs in Dashboard → Developers → Logs
- Verify database connection
- Check server logs for errors
- Ensure price IDs match Stripe products

**Usage limits not enforced:**
- Verify subscription is created in database
- Check `analysesUsedThisMonth` field
- Ensure webhook handler is processing `invoice.payment_succeeded`

## Additional Resources

- [Stripe Testing Guide](https://stripe.com/docs/testing)
- [Webhook Best Practices](https://stripe.com/docs/webhooks/best-practices)
- [SCA & 3D Secure](https://stripe.com/docs/strong-customer-authentication)
- [Subscription Billing Guide](https://stripe.com/docs/billing/subscriptions/overview)

## Questions?

For Stripe-specific questions:
- Stripe Support: https://support.stripe.com/
- Stripe Discord: https://discord.gg/stripe

For implementation questions:
- Check `/app/api/stripe` directory for implementation details
- Review webhook handler at `/app/api/stripe/webhook/route.ts`
