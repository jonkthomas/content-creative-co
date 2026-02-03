// Content Creative Co - Editorial Magazine Landing Page Content

export const siteConfig = {
  name: "Content Creative Co",
  tagline: "Where Ideas Become Stories That Inspire",
  domain: "contentcreativeco.com",
  email: "hello@contentcreativeco.com",
};

export const heroContent = {
  primer: "For brands who refuse to blend in",
  headlineStatic: "We craft",
  headlineMorphWords: ["Stories", "Articles", "Content", "Narratives"],
  headlineEnd: "that resonate",
  subheadline:
    "From technical deep-dives to lifestyle pieces, our diverse team of writers transforms complex topics into captivating content that educates, engages, and elevates your brand.",
  primaryCTA: "Start Your Story",
  secondaryCTA: "Explore Our Work",
};

// Content preview cards for hero section
export const contentPreviews = [
  {
    headline: "The Psychology of Viral Content",
    industry: "Marketing",
    readTime: "8 min read",
    excerpt:
      "What makes content spread like wildfire? We analyzed 10,000 viral articles to find the patterns...",
    engagement: "2.4K shares",
  },
  {
    headline: "Building Scalable APIs in 2024",
    industry: "Tech",
    readTime: "12 min read",
    excerpt:
      "The architecture decisions that separate good APIs from great ones. A deep-dive into modern practices...",
    engagement: "1.8K saves",
  },
  {
    headline: "The Mindful Morning Routine",
    industry: "Lifestyle",
    readTime: "5 min read",
    excerpt:
      "How the world's top performers structure their first hour. Science-backed habits that transform...",
    engagement: "3.1K shares",
  },
];

// Masthead section content
export const mastheadContent = {
  manifesto: `We believe content should do more than fill space. Every word we write serves a purpose—to inform, to inspire, to transform. In a world drowning in noise, we create signals. Clear, compelling narratives that cut through the clutter and connect with the people who matter most to your brand.

Our writers aren't just talented wordsmiths. They're researchers, strategists, and storytellers who become fluent in your industry's language. We don't write content about your business; we write content as your business.`,
  dropCapLetter: "W",
  stats: [
    { value: "500+", label: "articles published" },
    { value: "98%", label: "client satisfaction" },
    { value: "12M+", label: "readers reached" },
  ],
};

// Content types for the spread section
export const contentTypes = [
  {
    id: "technical",
    title: "Technical Deep-Dives",
    description:
      "Complex concepts made accessible. We translate technical jargon into clear, engaging content that positions you as an industry authority.",
    previewContent: {
      headline: "Understanding GraphQL Federation at Scale",
      excerpt:
        "When your microservices architecture grows beyond a handful of services, managing your API layer becomes critical. Here's how leading tech companies are solving this challenge...",
      tags: ["API Design", "Architecture", "Best Practices"],
    },
  },
  {
    id: "thought",
    title: "Thought Leadership",
    description:
      "Ideas that shape industries. We craft perspectives that establish executives as visionary voices worth following.",
    previewContent: {
      headline: "The Future of Remote Work Isn't What You Think",
      excerpt:
        "Everyone's talking about hybrid models. But the real transformation is happening in how we measure productivity, build culture, and define success...",
      tags: ["Leadership", "Future of Work", "Opinion"],
    },
  },
  {
    id: "seo",
    title: "SEO Articles",
    description:
      "Content that ranks and reads. Strategic optimization meets exceptional writing—because search engines and humans both deserve quality.",
    previewContent: {
      headline: "Complete Guide to Enterprise SaaS Security",
      excerpt:
        "From SOC 2 compliance to zero-trust architecture, this comprehensive guide covers everything IT leaders need to know about protecting their organization...",
      tags: ["Security", "Compliance", "Guide"],
    },
  },
  {
    id: "brand",
    title: "Brand Storytelling",
    description:
      "Narratives that create connection. We uncover the human stories within your brand and tell them in ways that build lasting relationships.",
    previewContent: {
      headline: "How a Garage Startup Became an Industry Leader",
      excerpt:
        "In 2012, three engineers had an idea. Ten years later, their solution powers 40% of the Fortune 500. This is the story of persistence, pivots, and purpose...",
      tags: ["Brand Story", "Case Study", "Inspiration"],
    },
  },
];

// Whale testimonials - featured quotes
export const whaleTestimonials = [
  {
    quote:
      "Content Creative Co transformed our technical documentation into engaging stories that our customers actually want to read. Our blog traffic increased 340% in six months.",
    author: "Sarah Chen",
    role: "VP of Marketing",
    company: "TechFlow Systems",
    highlight: "340% traffic increase",
  },
  {
    quote:
      "They took our complex financial concepts and made them accessible to everyday investors. The quality of writing is exceptional—it feels like having an in-house editorial team.",
    author: "Marcus Williams",
    role: "Chief Content Officer",
    company: "WealthWise Capital",
    highlight: "exceptional quality",
  },
  {
    quote:
      "Working with Content Creative Co was a game-changer for our health and wellness brand. Their writers understand how to balance scientific accuracy with engaging storytelling.",
    author: "Dr. Emily Rodriguez",
    role: "Founder & CEO",
    company: "Vitality Health",
    highlight: "game-changer",
  },
];

// School testimonials - smaller quotes
export const schoolTestimonials = [
  {
    quote:
      "The team delivered 50 articles in record time without compromising quality.",
    author: "James Park",
    company: "CloudNine Software",
  },
  {
    quote: "Our thought leadership pieces now get shared by industry leaders.",
    author: "Amanda Foster",
    company: "Innovative Labs",
  },
  {
    quote: "Finally, a content agency that understands B2B.",
    author: "Robert Kim",
    company: "Enterprise Solutions Inc",
  },
  {
    quote: "The research depth in every piece is remarkable.",
    author: "Lisa Thompson",
    company: "GreenTech Innovations",
  },
  {
    quote: "Our conversion rate from blog readers to leads doubled.",
    author: "David Martinez",
    company: "ScaleUp Agency",
  },
  {
    quote: "They captured our brand voice perfectly from day one.",
    author: "Jennifer Walsh",
    company: "Unity Foundation",
  },
  {
    quote: "15 first-page rankings in three months.",
    author: "Michael Chen",
    company: "Apex Digital",
  },
  {
    quote: "Creative, professional, and always on deadline.",
    author: "Rachel Green",
    company: "MediaFlow Studios",
  },
];

// Process steps styled as chapters
export const processSteps = [
  {
    chapter: "01",
    title: "Discovery",
    description:
      "We dive deep into your brand, audience, and goals to understand exactly what story needs to be told.",
    draftText: "Initial research and interviews",
    finalText: "Complete brand immersion",
  },
  {
    chapter: "02",
    title: "Strategy",
    description:
      "Our team develops a content roadmap that aligns with your business objectives and resonates with your readers.",
    draftText: "Topic ideation",
    finalText: "Strategic content calendar",
  },
  {
    chapter: "03",
    title: "Creation",
    description:
      "Expert writers craft compelling content that balances creativity with strategic messaging.",
    draftText: "First draft",
    finalText: "Polished narrative",
  },
  {
    chapter: "04",
    title: "Refinement",
    description:
      "Rigorous editing and optimization ensure every piece meets our exacting standards before delivery.",
    draftText: "Review and revisions",
    finalText: "Publication-ready content",
  },
];

// Portfolio showcase content
export const portfolioItems = [
  {
    headline: "The Psychology of Viral Content",
    industry: "Marketing",
    readTime: "8 min",
    excerpt:
      "What makes content spread like wildfire? We analyzed 10,000 viral articles to find the patterns that drive shares, saves, and engagement.",
    metrics: { views: "45K", shares: "2.4K", engagement: "12%" },
  },
  {
    headline: "Building Scalable APIs in 2024",
    industry: "Tech",
    readTime: "12 min",
    excerpt:
      "The architecture decisions that separate good APIs from great ones. A deep-dive into modern practices for handling millions of requests.",
    metrics: { views: "32K", shares: "1.8K", engagement: "8%" },
  },
  {
    headline: "The Mindful Morning Routine",
    industry: "Lifestyle",
    readTime: "5 min",
    excerpt:
      "How the world's top performers structure their first hour. Science-backed habits that transform productivity and wellbeing.",
    metrics: { views: "78K", shares: "3.1K", engagement: "15%" },
  },
  {
    headline: "Enterprise Security Best Practices",
    industry: "Tech",
    readTime: "15 min",
    excerpt:
      "From zero-trust architecture to employee training, a comprehensive guide to protecting your organization in the modern threat landscape.",
    metrics: { views: "28K", shares: "1.2K", engagement: "9%" },
  },
  {
    headline: "The Art of B2B Storytelling",
    industry: "Marketing",
    readTime: "7 min",
    excerpt:
      "Why the most successful B2B brands sound nothing like 'B2B brands.' Lessons from companies that broke the mold and won.",
    metrics: { views: "52K", shares: "2.8K", engagement: "11%" },
  },
  {
    headline: "Sustainable Living Guide",
    industry: "Lifestyle",
    readTime: "10 min",
    excerpt:
      "Small changes, big impact. Practical strategies for reducing your environmental footprint without sacrificing quality of life.",
    metrics: { views: "64K", shares: "4.2K", engagement: "18%" },
  },
];

export const fascinations = [
  "Why the best-performing content ignores conventional SEO rules",
  "The 'story spine' technique that makes readers forget they're reading marketing",
  "How one headline change increased click-through rate by 287%",
  "The hidden psychology behind content that gets shared",
  "Why 'educational content' fails—and what works instead",
  "The 3-paragraph formula that keeps readers scrolling to the end",
  "How we turn subject matter experts into compelling storytellers",
  "The research method that uncovers angles your competitors miss",
  "Why your best content ideas are hiding in customer support tickets",
  "The content calendar strategy that eliminated 'blank page' syndrome",
  "How to make technical topics fascinating without dumbing them down",
  "The editing process that transforms good writing into great writing",
  "Why consistency beats virality for long-term content success",
  "The audience insight technique that reveals what readers actually want",
  "How we achieve 98% client satisfaction (hint: it's not just good writing)",
  "The content repurposing system that 10x's your ROI",
  "Why the best B2B content sounds nothing like 'B2B content'",
  "The collaboration process that makes revisions nearly obsolete",
];

export const footerLinks = {
  services: [
    { label: "Blog Writing", href: "#portfolio" },
    { label: "Technical Content", href: "#content-types" },
    { label: "SEO Copywriting", href: "#content-types" },
    { label: "Brand Storytelling", href: "#content-types" },
  ],
  company: [
    { label: "About Us", href: "#masthead" },
    { label: "Our Process", href: "#process" },
    { label: "Case Studies", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

// Navigation sections for magazine page numbers
export const magazineSections = [
  { id: "hero", label: "Cover", pageNum: "01" },
  { id: "masthead", label: "Masthead", pageNum: "02" },
  { id: "portfolio", label: "Gallery", pageNum: "03" },
  { id: "content-types", label: "Services", pageNum: "04" },
  { id: "testimonials", label: "Reviews", pageNum: "05" },
  { id: "process", label: "Process", pageNum: "06" },
  { id: "contact", label: "Contact", pageNum: "07" },
];
