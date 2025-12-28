# Ad Campaign & Lead Capture Setup Guide

## Overview

This document outlines the complete setup for running successful ad campaigns and capturing high-quality leads for Pitch Deck Capital.

---

## 1. Lead Capture System

### Features Implemented

#### Smart Popup Triggers
The lead capture modal automatically appears based on user behavior:

1. **Exit Intent Detection**: Triggers when user moves mouse to leave the page
2. **Time-Based Trigger**: Appears after 30 seconds on page
3. **Scroll Depth Trigger**: Activates when user scrolls 70% down the page
4. **Session Management**: Only shows once per session to avoid annoying users

#### Lead Information Captured
- Email address (required)
- Phone number
- First name & Last name
- Company name
- Message/pitch deck details
- **UTM parameters** (automatically tracked for campaign attribution)
- IP address & User agent (for fraud prevention)
- Lead source tracking

#### Security
- **Google reCAPTCHA v2** integration to prevent bot submissions
- Duplicate email detection and smart updating

### Database Schema

The `Lead` model tracks:
- Contact information
- Lead source (HOMEPAGE_POPUP, PRICING_PAGE, BLOG_POST, etc.)
- Lead status (NEW, CONTACTED, QUALIFIED, CONVERTED, etc.)
- Campaign attribution (UTM parameters)
- Conversion tracking

---

## 2. Google reCAPTCHA Setup

### Current Status
**Test keys are currently configured** - these allow all verifications to pass.

### Production Setup (REQUIRED for launch)

1. **Get reCAPTCHA Keys**:
   - Go to https://www.google.com/recaptcha/admin/create
   - Choose "reCAPTCHA v2" → "I'm not a robot" Checkbox
   - Add your domain: `pitchgenius.net`
   - Accept the terms and click Submit

2. **Update Environment Variables**:
   ```bash
   NEXT_PUBLIC_RECAPTCHA_SITE_KEY=your_site_key_here
   RECAPTCHA_SECRET_KEY=your_secret_key_here
   ```

---

## 3. Ad Campaign Strategy

### Research-Backed Recommendations

Based on analysis of successful SaaS pitch deck tools, here's your comprehensive ad strategy:

### A. Google Ads Strategy

#### Campaign Structure

**1. Search Campaigns** (High Intent)
- **Target Keywords**:
  - Brand protection: "pitch deck analysis", "pitch deck review", "pitch deck feedback"
  - Competitor: "pitch deck consultant alternative", "pitch deck service"
  - Problem-aware: "how to improve pitch deck", "pitch deck score"
  - Solution-aware: "AI pitch deck analysis", "automated pitch deck review"

**2. Performance Max Campaigns**
- Let Google's AI find converting customers across all channels
- Use your best-performing creative assets
- Target: Free trial signups and paid subscriptions

**3. Display/Retargeting**
- Retarget website visitors who didn't convert
- Showcase social proof and success stories
- 30-day cookie window

#### Ad Copy Formula

**Headlines** (rotate these):
- "89% Funding Success Rate → Analyze Your Deck"
- "Get Your Pitch Deck Score in Minutes"
- "1,000+ Startups Funded → Start Free Today"
- "Turn Your Pitch Deck Into Investor Meetings"

**Descriptions**:
- Focus on benefits, not features
- Include social proof ("Trusted by 500+ startups")
- Clear CTA: "Start Free Analysis", "Get Funded Faster"
- Mention AI-powered for credibility

#### Budget Recommendations
- **Phase 1 (Testing)**: $1,000-2,000/month
  - 60% Search campaigns
  - 30% Performance Max
  - 10% Retargeting
- **Phase 2 (Scaling)**: $5,000-10,000/month
  - Scale what works
  - Add competitive campaigns

### B. Facebook/Meta Ads Strategy

#### Campaign Funnel

**Top of Funnel (TOFU) - Awareness**
- **Objective**: Build brand awareness among entrepreneurs
- **Content**: 
  - Educational content: "10 Things Investors Look For"
  - Success stories: "How Sarah Raised $2M"
  - Industry insights: "Pitch Deck Mistakes to Avoid"
- **Targeting**:
  - Job titles: Founder, CEO, Entrepreneur, Startup Owner
  - Interests: Entrepreneurship, Startup funding, Y Combinator
  - Lookalike audiences of existing customers

**Middle of Funnel (MOFU) - Consideration**
- **Objective**: Engage warm audience
- **Content**:
  - Free resources: "Download: Pitch Deck Template"
  - Webinar: "Live Pitch Deck Teardown"
  - Case studies with specific results
- **Targeting**: Website visitors, video viewers, engaged users

**Bottom of Funnel (BOFU) - Conversion**
- **Objective**: Drive trial signups and subscriptions
- **Content**:
  - Limited time offers
  - Social proof heavy ads
  - Direct response: "Get Your Score Now"
- **Targeting**: 
  - Retarget homepage visitors
  - Retarget pricing page visitors (high intent)
  - Lead form abandoners

#### Ad Creative Guidelines

**Video Ads** (Best performing):
- 15-30 seconds max
- Show actual product in action
- Before/after score improvements
- Founder testimonials

**Image Ads**:
- Bold headline with benefit
- Screenshot of score report
- Trust badges ("500+ Funded Startups")
- Clear CTA button

**Carousel Ads**:
- Slide 1: Problem ("Is Your Pitch Deck Investor-Ready?")
- Slides 2-5: Features/benefits
- Slide 6: CTA with social proof

#### Budget Recommendations
- **Phase 1**: $2,000-3,000/month
  - 50% TOFU (audience building)
  - 30% MOFU (engagement)
  - 20% BOFU (conversion)
- **Phase 2**: $5,000-10,000/month
  - Scale winning campaigns
  - Expand lookalike audiences

### C. LinkedIn Ads (B2B Focus)

**Best for**: Reaching founders actively seeking funding

**Campaign Types**:
1. **Sponsored Content**: Share blog posts and success stories
2. **Message Ads**: Direct outreach to founders
3. **Lead Gen Forms**: Native form fill (pre-populated)

**Targeting**:
- Job titles: Founder, Co-Founder, CEO, Chief Executive
- Company size: 1-50 employees (startups)
- Interests: Venture Capital, Startup Funding, Entrepreneurship

**Budget**: $1,500-3,000/month (higher CPC but quality leads)

### D. Creative Testing Strategy

**A/B Test These Elements**:
1. Headlines: Feature-focused vs. Benefit-focused vs. Question-based
2. Images: Product screenshots vs. Founder photos vs. Infographics
3. CTAs: "Start Free" vs. "Get My Score" vs. "Analyze Now"
4. Social proof: Testimonials vs. Statistics vs. Logos
5. Offer: Free trial vs. Free analysis vs. Limited discount

**Testing Framework**:
- Test one element at a time
- Minimum 1,000 impressions per variant
- 95% statistical significance before deciding winner
- Run tests for 7-14 days

---

## 4. Landing Page Optimization

### Current Implementation

✅ **SEO Optimized**
- Comprehensive metadata and keywords
- OpenGraph tags for social sharing
- Twitter Cards for better engagement
- Structured data (JSON-LD) for rich snippets
- Canonical URLs

✅ **Conversion Optimized**
- Clear value proposition above the fold
- Social proof ("Trusted by 500+ Startups")
- Strong CTAs throughout the page
- Trust indicators (stats, testimonials)
- Multiple conversion paths

✅ **Mobile Optimized**
- Responsive design
- Fast loading
- Touch-friendly buttons

### Recommended A/B Tests

1. **Headline Variations**:
   - Current: "Turn Your Pitch Deck Into Funding Success"
   - Test A: "Get Funded 89% Faster With AI Analysis"
   - Test B: "Is Your Pitch Deck Investor-Ready? Find Out in 5 Minutes"

2. **CTA Button Text**:
   - Current: "Start Free Analysis"
   - Test A: "Analyze My Deck Now"
   - Test B: "Get My Funding Score"

3. **Social Proof**:
   - Current: "Trusted by 500+ Startups"
   - Test A: "$250M+ Raised by Our Users"
   - Test B: "1,000+ Decks Analyzed This Month"

---

## 5. Campaign Tracking & Attribution

### UTM Parameters

**Structure Your URLs Like This**:

```
https://pitchgenius.net/?utm_source=google&utm_medium=cpc&utm_campaign=search_brand&utm_content=ad_variant_1&utm_term=pitch_deck_analysis
```

**Campaign Naming Convention**:

**Google Ads**:
- `utm_source=google`
- `utm_medium=cpc`
- `utm_campaign=search_[campaign_type]` (e.g., search_brand, search_competitor)

**Facebook Ads**:
- `utm_source=facebook`
- `utm_medium=paid_social`
- `utm_campaign=fb_[funnel_stage]_[objective]` (e.g., fb_tofu_awareness)

**LinkedIn Ads**:
- `utm_source=linkedin`
- `utm_medium=paid_social`
- `utm_campaign=li_[campaign_type]`

### Lead Source Tracking

The system automatically tracks:
- Which page the lead came from
- All UTM parameters
- Timestamp of submission
- Device and browser information

### Key Metrics to Track

**Acquisition Metrics**:
- Cost Per Click (CPC)
- Click-Through Rate (CTR)
- Impression Share
- Quality Score (Google Ads)

**Conversion Metrics**:
- Lead Capture Rate
- Cost Per Lead (CPL)
- Lead-to-Trial Conversion Rate
- Trial-to-Paid Conversion Rate
- Customer Acquisition Cost (CAC)

**ROI Metrics**:
- Customer Lifetime Value (LTV)
- LTV:CAC Ratio (target: 3:1 or higher)
- Payback Period (target: < 12 months)
- Return on Ad Spend (ROAS)

---

## 6. Email Marketing Integration

### Recommended Next Steps

1. **Connect Email Marketing Platform**
   - Mailchimp, ConvertKit, or SendGrid
   - Auto-add leads to nurture sequences

2. **Welcome Email Sequence**:
   - **Email 1 (Immediate)**: Thank you + value
   - **Email 2 (Day 2)**: Educational content
   - **Email 3 (Day 5)**: Case study
   - **Email 4 (Day 7)**: Special offer
   - **Email 5 (Day 10)**: Urgency/scarcity

3. **Segmentation**:
   - By lead source (paid vs. organic)
   - By engagement level
   - By company size/stage

---

## 7. Conversion Rate Optimization (CRO)

### Current Conversion Funnel

```
Ad Click → Landing Page → Lead Capture → Trial Signup → Paid Subscription
```

### Optimization Checklist

**Page Speed**:
- ✅ Optimized images
- ✅ Lazy loading
- ⚠️ Monitor Core Web Vitals

**Trust Signals**:
- ✅ Social proof displayed
- ✅ Testimonials with names/photos
- ✅ Stats and metrics
- 🎯 Add: Security badges, press mentions, investor logos

**Friction Reduction**:
- ✅ Single-page lead capture
- ✅ Pre-filled forms where possible
- ✅ Clear value exchange
- 🎯 Add: Exit-intent offers, live chat support

**Value Communication**:
- ✅ Clear benefits listed
- ✅ Visual representations
- ✅ Comparison to alternatives
- 🎯 Add: ROI calculator, interactive demo

---

## 8. Launch Checklist

### Before Running Paid Ads

- [ ] Replace test reCAPTCHA keys with production keys
- [ ] Set up Google Analytics 4 (replace placeholder measurement ID)
- [ ] Set up Google Tag Manager for event tracking
- [ ] Configure Facebook Pixel
- [ ] Set up conversion tracking in ad platforms
- [ ] Create UTM parameter spreadsheet
- [ ] Set up email notification for new leads
- [ ] Test lead capture form on all devices
- [ ] Set up lead CRM workflow
- [ ] Create ad creative assets (images, videos)
- [ ] Write ad copy variations (10+ per campaign)
- [ ] Set up retargeting audiences
- [ ] Configure budget alerts
- [ ] Establish baseline metrics

### Week 1 Actions

- [ ] Launch small test campaigns ($50-100/day)
- [ ] Monitor lead quality
- [ ] Check CAPTCHA is working
- [ ] Verify UTM tracking
- [ ] Test lead notification flow
- [ ] Monitor page load times
- [ ] Check mobile experience

### Weekly Monitoring

- [ ] Review campaign performance
- [ ] Analyze lead source quality
- [ ] Check conversion rates by source
- [ ] Pause underperforming ads
- [ ] Scale winning campaigns
- [ ] Test new ad variations
- [ ] Update audience segments
- [ ] Review and respond to leads

---

## 9. Growth Hacks & Creative Strategies

### Viral Loop Opportunities

1. **Referral Program Enhancement**
   - Offer free analysis for sharing results
   - Create shareable score badges
   - "My deck scored 87/100 - try yours!"

2. **Content Marketing**
   - Weekly pitch deck teardowns on LinkedIn
   - "Pitch Deck Roast" YouTube series
   - Partner with startup podcasts

3. **Community Building**
   - Create Slack community for founders
   - Host monthly virtual pitch events
   - Partner with accelerators and incubators

4. **Strategic Partnerships**
   - Integration with pitch deck design tools
   - Partner with cap table management SaaS
   - Co-marketing with founder education platforms

5. **PR & Thought Leadership**
   - Guest posts on TechCrunch, VentureBeat
   - Publish annual "State of Pitch Decks" report
   - Sponsor startup events and demo days

### Budget-Friendly Tactics

1. **Product Hunt Launch**
   - Plan for Tuesday-Thursday
   - Prepare maker's story
   - Rally community support

2. **Reddit Marketing**
   - r/startups, r/entrepreneur
   - Provide value first, promote second
   - Host "Ask Me Anything" sessions

3. **Quora/Stack Exchange**
   - Answer pitch deck questions
   - Link to relevant blog content
   - Build authority

4. **LinkedIn Organic**
   - Daily posts with insights
   - Engage with founder content
   - Build personal brand

5. **Twitter Strategy**
   - Share mini pitch deck tips
   - Engage with #startup community
   - Thread breakdowns of funded decks

---

## 10. Support & Resources

### Documentation
- [Stripe Setup Guide](./STRIPE_SETUP.md)
- [Google Analytics Setup](https://analytics.google.com)
- [Google Tag Manager](https://tagmanager.google.com)
- [Facebook Business Manager](https://business.facebook.com)

### Key Files
- Lead capture modal: `/components/lead-capture-modal.tsx`
- Lead API endpoint: `/app/api/leads/submit/route.ts`
- Homepage with triggers: `/app/_components/home-client.tsx`
- Database schema: `/prisma/schema.prisma`

### Next Implementation Steps

1. Set up email notifications for new leads
2. Create admin dashboard to view leads
3. Integrate with email marketing platform
4. Set up automated lead nurture sequences
5. Build custom audience exports for ad platforms
6. Implement advanced analytics dashboards

---

## Success Metrics (3-Month Goals)

**Traffic**:
- 10,000+ monthly visitors
- 3%+ lead capture rate = 300+ leads/month

**Conversions**:
- 20%+ lead-to-trial conversion = 60 trials/month
- 15%+ trial-to-paid conversion = 9 paid customers/month

**Revenue**:
- Average $50/month (blended) = $450 MRR from ads
- LTV = $600 (12-month retention)
- Target CAC = $200 (3:1 LTV:CAC ratio)

**Ad Spend Efficiency**:
- CPL target: $10-20
- ROAS target: 3:1 or higher
- Payback period: < 5 months

---

*Last Updated: December 2024*
*For questions or assistance, refer to the main documentation or create an issue.*
