import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { stripe } from '@/lib/stripe';
import { prisma } from '@/lib/db';
import { SUBSCRIPTION_LIMITS } from '@/lib/subscription-limits';
import Stripe from 'stripe';

export const dynamic = 'force-dynamic';

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const headersList = await headers();
    const signature = headersList.get('stripe-signature');

    if (!signature) {
      return NextResponse.json({ error: 'No signature' }, { status: 400 });
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err: any) {
      console.error('Webhook signature verification failed:', err?.message);
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    // Handle the event
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        const userId = session.metadata?.userId;
        const tier = session.metadata?.tier as 'STARTER' | 'PROFESSIONAL' | 'PREMIUM';

        if (!userId || !tier) {
          console.error('Missing userId or tier in session metadata');
          break;
        }

        const subscription = await stripe.subscriptions.retrieve(
          session.subscription as string
        );

        const limits = SUBSCRIPTION_LIMITS[tier];

        // Update or create subscription in database
        const dbSubscription = await prisma.subscription.upsert({
          where: { stripeCustomerId: session.customer as string },
          create: {
            userId,
            tier,
            status: 'ACTIVE',
            stripeCustomerId: session.customer as string,
            stripeSubscriptionId: subscription.id,
            stripePriceId: subscription.items.data[0]?.price?.id || null,
            currentPeriodStart: new Date((subscription as any).current_period_start * 1000),
            currentPeriodEnd: new Date((subscription as any).current_period_end * 1000),
            monthlyAnalysisLimit: limits.monthlyAnalyses,
            analysesUsedThisMonth: 0,
          },
          update: {
            tier,
            status: 'ACTIVE',
            stripeSubscriptionId: subscription.id,
            stripePriceId: subscription.items.data[0]?.price?.id || null,
            currentPeriodStart: new Date((subscription as any).current_period_start * 1000),
            currentPeriodEnd: new Date((subscription as any).current_period_end * 1000),
            monthlyAnalysisLimit: limits.monthlyAnalyses,
            analysesUsedThisMonth: 0,
          },
        });

        // Handle affiliate referral if user was referred
        const user = await prisma.user.findUnique({
          where: { id: userId },
          select: { referredBy: true },
        });

        if (user?.referredBy) {
          const affiliate = await prisma.affiliate.findUnique({
            where: { referralCode: user.referredBy },
          });

          if (affiliate && affiliate.status === 'ACTIVE') {
            // Calculate commission (20% of subscription price)
            const priceAmount = subscription.items.data[0]?.price?.unit_amount || 0;
            const commissionAmount = Math.floor(priceAmount * 0.20);

            // Check if referral record already exists
            const existingReferral = await prisma.referral.findFirst({
              where: {
                affiliateId: affiliate.id,
                referredUserId: userId,
              },
            });

            if (!existingReferral) {
              // Create referral record
              await prisma.referral.create({
                data: {
                  affiliateId: affiliate.id,
                  referredUserId: userId,
                  subscriptionId: dbSubscription.id,
                  status: 'CONVERTED',
                  commissionRate: 20,
                  commissionAmount,
                  convertedAt: new Date(),
                },
              });

              // Update affiliate earnings
              await prisma.affiliate.update({
                where: { id: affiliate.id },
                data: {
                  convertedReferrals: { increment: 1 },
                  totalEarnings: { increment: commissionAmount },
                  pendingEarnings: { increment: commissionAmount },
                },
              });
            }
          }
        }
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;
        const dbSubscription = await prisma.subscription.findUnique({
          where: { stripeSubscriptionId: subscription.id },
        });

        if (dbSubscription) {
          await prisma.subscription.update({
            where: { id: dbSubscription.id },
            data: {
              status: subscription.status.toUpperCase() as any,
              currentPeriodStart: new Date((subscription as any).current_period_start * 1000),
              currentPeriodEnd: new Date((subscription as any).current_period_end * 1000),
              cancelAtPeriodEnd: subscription.cancel_at_period_end,
            },
          });
        }
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        const dbSubscription = await prisma.subscription.findUnique({
          where: { stripeSubscriptionId: subscription.id },
        });

        if (dbSubscription) {
          await prisma.subscription.update({
            where: { id: dbSubscription.id },
            data: {
              status: 'CANCELED',
              tier: 'FREE',
              monthlyAnalysisLimit: 0,
            },
          });
        }
        break;
      }

      case 'invoice.payment_succeeded': {
        const invoice = event.data.object as Stripe.Invoice;
        const subscriptionId = (invoice as any).subscription as string;

        if (subscriptionId) {
          const dbSubscription = await prisma.subscription.findUnique({
            where: { stripeSubscriptionId: subscriptionId },
          });

          if (dbSubscription) {
            // Reset monthly usage on successful payment
            await prisma.subscription.update({
              where: { id: dbSubscription.id },
              data: {
                analysesUsedThisMonth: 0,
                status: 'ACTIVE',
              },
            });
          }
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error('Webhook error:', error);
    return NextResponse.json(
      { error: error?.message || 'Webhook failed' },
      { status: 500 }
    );
  }
}