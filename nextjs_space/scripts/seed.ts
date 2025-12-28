import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import Stripe from 'stripe';

const prisma = new PrismaClient();

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is required');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2025-11-17.clover',
  typescript: true,
});

async function createStripeProducts() {
  console.log('Creating Stripe products and prices...');

  try {
    // Check if products already exist
    const existingProducts = await stripe.products.list({ limit: 10 });
    const productNames = existingProducts.data.map((p) => p.name);

    if (
      productNames.includes('Starter Plan') &&
      productNames.includes('Professional Plan') &&
      productNames.includes('Premium Plan')
    ) {
      console.log('Stripe products already exist, skipping creation...');
      return;
    }

    // Create Starter Plan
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

    // Create Professional Plan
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

    // Create Premium Plan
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

    console.log('Stripe products created successfully!');
    console.log('\nIMPORTANT: Add these to your .env file:');
    console.log(`STRIPE_STARTER_PRICE_ID=${starterPrice.id}`);
    console.log(`STRIPE_PROFESSIONAL_PRICE_ID=${professionalPrice.id}`);
    console.log(`STRIPE_PREMIUM_PRICE_ID=${premiumPrice.id}`);
    console.log();
  } catch (error: any) {
    console.error('Error creating Stripe products:', error?.message);
  }
}

async function seedDatabase() {
  console.log('Seeding database...');

  try {
    // Check if test user exists
    const existingUser = await prisma.user.findUnique({
      where: { email: 'john@doe.com' },
    });

    if (existingUser) {
      console.log('Test user already exists, skipping seed...');
      return;
    }

    // Create test user
    const hashedPassword = await bcrypt.hash('johndoe123', 10);

    const user = await prisma.user.create({
      data: {
        email: 'john@doe.com',
        password: hashedPassword,
        firstName: 'John',
        lastName: 'Doe',
        name: 'John Doe',
      },
    });

    // Create free subscription for test user
    await prisma.subscription.create({
      data: {
        userId: user.id,
        tier: 'FREE',
        status: 'ACTIVE',
        monthlyAnalysisLimit: 0,
        analysesUsedThisMonth: 0,
      },
    });

    console.log('Database seeded successfully!');
    console.log('Test user created: john@doe.com / johndoe123');
  } catch (error: any) {
    console.error('Error seeding database:', error?.message);
  }
}

async function seedBlogContent() {
  console.log('Seeding blog content...');

  try {
    // Check if blog content already exists
    const existingPosts = await prisma.blogPost.count();
    
    if (existingPosts > 0) {
      console.log('Blog content already exists, skipping...');
      return;
    }

    // Create blog categories
    const categories = await Promise.all([
      prisma.blogCategory.create({
        data: {
          name: 'Pitch Deck Tips',
          slug: 'pitch-deck-tips',
          description: 'Best practices and tips for creating effective pitch decks',
        },
      }),
      prisma.blogCategory.create({
        data: {
          name: 'Fundraising',
          slug: 'fundraising',
          description: 'Strategies and insights for raising capital',
        },
      }),
      prisma.blogCategory.create({
        data: {
          name: 'Startup Strategy',
          slug: 'startup-strategy',
          description: 'Strategic advice for growing your startup',
        },
      }),
    ]);

    // Create blog posts with generated cover images
    await prisma.blogPost.createMany({
      data: [
        {
          title: '10 Essential Elements of a Winning Pitch Deck',
          slug: '10-essential-elements-winning-pitch-deck',
          excerpt: 'Discover the key components that every successful pitch deck must have to capture investor attention and secure funding for your startup.',
          content: `<h2>Introduction</h2><p>Creating a winning pitch deck is crucial for any entrepreneur seeking funding. Your pitch deck is often the first impression investors have of your business, and it needs to be perfect. In this comprehensive guide, we'll explore the 10 essential elements that every successful pitch deck must include.</p><h2>1. The Problem Statement</h2><p>Start by clearly defining the problem your startup solves. Investors need to understand the pain point you're addressing and why it matters. Use real-world examples and data to illustrate the significance of the problem.</p><h2>2. Your Solution</h2><p>Present your solution in a clear, compelling way. Explain how your product or service solves the problem better than existing alternatives. Focus on the unique value proposition that sets you apart.</p><h2>3. Market Opportunity</h2><p>Demonstrate the size and growth potential of your target market. Investors want to see that there's a large enough opportunity to justify their investment. Include market research, total addressable market (TAM), and growth projections.</p><h2>4. Business Model</h2><p>Clearly explain how your company makes money. Detail your revenue streams, pricing strategy, and unit economics. Investors need to understand your path to profitability.</p><h2>5. Traction and Milestones</h2><p>Showcase your progress with concrete metrics. This could include user growth, revenue figures, partnerships, or product development milestones. Traction proves that your concept works.</p><h2>6. Competitive Advantage</h2><p>Identify your competitors and explain why you'll win. Highlight your unique advantages, whether they're technological, operational, or related to team expertise.</p><h2>7. Your Team</h2><p>Introduce your core team members and their relevant experience. Investors bet on people as much as ideas. Show why your team is uniquely qualified to execute this vision.</p><h2>8. Financial Projections</h2><p>Present realistic financial forecasts for the next 3-5 years. Include revenue projections, key assumptions, and major cost drivers. Be prepared to defend your numbers.</p><h2>9. Funding Requirements</h2><p>Clearly state how much capital you're raising and how you'll use it. Break down the allocation across key areas like product development, marketing, and team expansion.</p><h2>10. The Ask and Vision</h2><p>End with a clear call to action. Reiterate your funding ask and paint a compelling vision of what success looks like. Leave investors excited about the opportunity.</p><h2>Conclusion</h2><p>A winning pitch deck combines these elements into a cohesive, compelling story. Remember, your deck should be visual, concise, and focused on the most important information that will help investors make a decision.</p>`,
          coverImage: 'https://cdn.abacus.ai/images/144983fb-a062-4549-b227-4fed7ddca861.jpg',
          categoryId: categories[0].id,
          published: true,
          publishedAt: new Date('2024-11-15'),
          readTime: 8,
        },
        {
          title: 'How to Tell Your Startup Story to Investors',
          slug: 'how-to-tell-startup-story-investors',
          excerpt: 'Master the art of storytelling to captivate investors. Learn how to craft a compelling narrative that resonates and drives funding decisions.',
          content: `<h2>The Power of Storytelling</h2><p>In the world of startup fundraising, facts and figures matter—but storytelling matters more. Your ability to craft and deliver a compelling narrative can be the difference between securing funding and walking away empty-handed.</p><h2>Why Stories Matter</h2><p>Humans are hardwired for stories. We remember stories far better than we remember data points or bullet lists. When you tell a great story, you create an emotional connection with investors that transcends the rational evaluation of your business metrics.</p><h2>The Hero's Journey Framework</h2><p>Structure your startup story using the classic hero's journey framework. Your customer is the hero, the problem they face is the challenge, and your product is the magical solution that helps them succeed.</p><h2>Start With the Why</h2><p>Before diving into what your company does or how it works, explain why it exists. What personal experience or insight led you to start this company? What change do you want to see in the world?</p><h2>Make It Personal</h2><p>Share your own journey as a founder. What obstacles have you overcome? What lessons have you learned? Personal anecdotes make your story memorable and help investors connect with you as a person, not just a pitch.</p><h2>Show, Don't Tell</h2><p>Use concrete examples and customer testimonials to illustrate your impact. Instead of saying "our product is easy to use," share a story about a customer who went from frustrated to delighted.</p><h2>Create Tension and Resolution</h2><p>Every good story has conflict. Acknowledge the challenges and risks in your business, then explain how you're addressing them. This honesty builds credibility.</p><h2>Paint a Vision of the Future</h2><p>Help investors see the world you're trying to create. What does success look like in 5 or 10 years? How will the market be different because of your company?</p><h2>Practice Your Delivery</h2><p>A great story poorly delivered falls flat. Practice your pitch until you can deliver it naturally, with appropriate emotion and pacing. Record yourself and watch it back.</p><h2>Conclusion</h2><p>Mastering the art of storytelling takes time, but it's one of the most valuable skills you can develop as a founder. When you can tell a compelling story about your startup, you'll find that investors lean in, ask better questions, and ultimately, write bigger checks.</p>`,
          coverImage: 'https://cdn.abacus.ai/images/93830972-b658-4e27-906e-b98f46072216.jpg',
          categoryId: categories[1].id,
          published: true,
          publishedAt: new Date('2024-11-20'),
          readTime: 7,
        },
        {
          title: 'Common Pitch Deck Mistakes That Cost You Funding',
          slug: 'common-pitch-deck-mistakes-cost-funding',
          excerpt: 'Avoid these critical mistakes that cause investors to pass on otherwise promising startups. Learn what not to do in your pitch deck.',
          content: `<h2>Introduction</h2><p>Even the best startup ideas can fail to secure funding due to avoidable pitch deck mistakes. Understanding what turns investors off is just as important as knowing what attracts them. Let's explore the most common mistakes and how to avoid them.</p><h2>Mistake #1: Too Much Text</h2><p>Your pitch deck is not a business plan. If your slides are packed with paragraphs of text, investors will tune out. Use bullet points sparingly and rely on visuals to tell your story.</p><h2>Mistake #2: Vague Market Size Claims</h2><p>Saying "we're targeting a $100 billion market" without explaining your specific addressable market is a red flag. Be specific about your TAM, SAM, and SOM.</p><h2>Mistake #3: No Clear Problem</h2><p>If investors don't understand the problem you're solving within the first 2 minutes, you've lost them. Make the pain point crystal clear and relatable.</p><h2>Mistake #4: Ignoring the Competition</h2><p>Claiming you have "no competition" shows naivety. Every solution has alternatives, even if it's just the status quo. Acknowledge competitors and explain your advantages.</p><h2>Mistake #5: Unrealistic Financial Projections</h2><p>Hockey stick projections with no supporting logic destroy credibility. Show realistic growth based on clear assumptions and comparable companies.</p><h2>Mistake #6: Weak Team Slide</h2><p>Investors invest in people first, ideas second. If your team slide is an afterthought or shows lack of relevant experience, it's a major red flag.</p><h2>Mistake #7: No Traction Evidence</h2><p>Claiming future success without proving current momentum doesn't work. Show real metrics, even if they're small. Growth rate matters more than absolute numbers.</p><h2>Mistake #8: Unclear Funding Ask</h2><p>Being vague about how much money you need and how you'll use it suggests poor planning. Be specific about your funding requirements and use of proceeds.</p><h2>Mistake #9: Too Many Slides</h2><p>A pitch deck should be 10-15 slides maximum. Any more and you risk losing attention. If you need to include additional information, create an appendix.</p><h2>Mistake #10: Poor Design</h2><p>Inconsistent fonts, colors, and layouts make your deck look unprofessional. Invest in good design—it signals attention to detail and respect for the investor's time.</p><h2>Conclusion</h2><p>Avoiding these common mistakes won't guarantee funding, but they'll ensure your deck gets the attention it deserves. Remember, your pitch deck's job is to get you to the next meeting, not to close the deal on the spot.</p>`,
          coverImage: 'https://cdn.abacus.ai/images/15e97d28-034c-4d7f-8a80-56beb7dddc56.jpg',
          categoryId: categories[0].id,
          published: true,
          publishedAt: new Date('2024-11-25'),
          readTime: 6,
        },
        {
          title: 'Mastering Financial Projections in Your Pitch Deck',
          slug: 'mastering-financial-projections-pitch-deck',
          excerpt: 'Create credible financial projections that investors will believe. Learn the key metrics, assumptions, and presentation techniques.',
          content: `<h2>Why Financial Projections Matter</h2><p>Financial projections are one of the most scrutinized parts of any pitch deck. They need to be ambitious enough to show big potential, but realistic enough to be credible. This balance is what we'll help you achieve.</p><h2>Start With the Right Timeframe</h2><p>Most investors want to see 3-5 year projections. Anything less suggests short-term thinking; anything more becomes too speculative. Focus on monthly projections for year 1, quarterly for year 2, and annually thereafter.</p><h2>Key Metrics to Include</h2><p>Don't just show revenue growth. Include key metrics like: Customer Acquisition Cost (CAC), Lifetime Value (LTV), Monthly Recurring Revenue (MRR), Churn Rate, Gross Margin, and Burn Rate.</p><h2>Bottom-Up Modeling</h2><p>Build your projections from the ground up based on unit economics. Start with assumptions about conversion rates, pricing, and costs per customer. This approach is far more credible than top-down market share models.</p><h2>Show Your Assumptions</h2><p>Never hide your assumptions. Show investors exactly what you're assuming about market size, conversion rates, pricing, and costs. This transparency builds trust.</p><h2>Compare to Benchmarks</h2><p>Reference industry benchmarks and comparable companies. If your projections show better metrics than similar companies, explain why. If they're worse, address it proactively.</p><h2>Include Different Scenarios</h2><p>Consider showing base case, best case, and worst case scenarios. This demonstrates that you've thought through risks and shows your projections aren't overly optimistic.</p><h2>Be Conservative on Revenue, Aggressive on Learning</h2><p>It's better to exceed modest projections than to fall short of aggressive ones. Underpromise and overdeliver. However, do show that you're ambitious and know how to scale.</p><h2>Show the Path to Profitability</h2><p>Even if you're not profitable today, show when you expect to reach profitability and what needs to happen to get there. Investors want to see that you have a plan.</p><h2>Visual Presentation Matters</h2><p>Use clean charts and graphs. A waterfall chart showing revenue build-up or a cohort analysis can be powerful. Make complex data easy to understand at a glance.</p><h2>Prepare for Questions</h2><p>Investors will challenge your projections. Be ready to defend every number and assumption. Know your model inside and out, and be able to adjust it in real-time during discussions.</p><h2>Conclusion</h2><p>Great financial projections show that you understand your business model, know your market, and can think strategically about growth. They're not about predicting the future perfectly—they're about demonstrating clear thinking and sound business judgment.</p>`,
          coverImage: 'https://cdn.abacus.ai/images/c46c4a1f-aa33-464b-aea3-ffd42f3e6b63.jpg',
          categoryId: categories[2].id,
          published: true,
          publishedAt: new Date('2024-12-01'),
          readTime: 9,
        },
      ],
    });

    console.log('Blog content seeded successfully!');
    console.log(`Created ${categories.length} categories and 4 blog posts`);
  } catch (error: any) {
    console.error('Error seeding blog content:', error?.message);
  }
}

async function main() {
  console.log('Starting seed process...');
  console.log();

  await createStripeProducts();
  await seedDatabase();
  await seedBlogContent();

  console.log();
  console.log('Seed process completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
