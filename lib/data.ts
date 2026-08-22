import {
  Megaphone,
  ShoppingBag,
  Search,
  Play,
  Mail,
  BarChart3,
  Target,
  TrendingUp,
  Award,
  Grid3x3,
  Users,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  benefits: string[];
  ctaLabel: string;
};

export const services: Service[] = [
  {
    icon: Megaphone,
    title: "Meta Ads",
    description:
      "Facebook and Instagram campaigns engineered for profitable scale, not vanity metrics.",
    benefits: [
      "Full-funnel creative strategy",
      "Advantage+ campaign structuring",
      "Weekly optimization & reporting",
    ],
    ctaLabel: "See how we scale Meta Ads",
  },
  {
    icon: ShoppingBag,
    title: "Shopify Development",
    description:
      "Conversion-focused store builds and redesigns that turn browsers into buyers.",
    benefits: [
      "Custom Shopify theme development",
      "Mobile-first, speed-optimized builds",
      "Landing pages built to convert",
    ],
    ctaLabel: "Explore Shopify development",
  },
  {
    icon: Search,
    title: "Google Ads",
    description:
      "Search, Shopping, and Performance Max campaigns that capture high-intent demand.",
    benefits: [
      "Keyword and intent-based targeting",
      "Shopping feed optimization",
      "Continuous bid refinement",
    ],
    ctaLabel: "See our Google Ads approach",
  },
  {
    icon: Play,
    title: "TikTok Ads",
    description:
      "Native, scroll-stopping creative that turns TikTok's algorithm into a growth channel.",
    benefits: [
      "UGC-style creative production",
      "Spark Ads and creator partnerships",
      "Rapid creative testing cycles",
    ],
    ctaLabel: "Learn about TikTok Ads",
  },
  {
    icon: Mail,
    title: "Email Marketing",
    description:
      "Klaviyo flows and campaigns that turn one-time buyers into repeat customers.",
    benefits: [
      "Abandoned cart & post-purchase flows",
      "Segmented campaign strategy",
      "Revenue-per-email tracking",
    ],
    ctaLabel: "See our retention strategy",
  },
  {
    icon: BarChart3,
    title: "Analytics & Tracking",
    description:
      "Clean, accurate data infrastructure so every decision is backed by numbers, not guesses.",
    benefits: [
      "GA4 and Google Tag Manager setup",
      "Meta Pixel and server-side tracking",
      "Custom performance dashboards",
    ],
    ctaLabel: "See how we track performance",
  },
];

export type WhyCard = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const whyKafix: WhyCard[] = [
  {
    icon: Target,
    title: "ROI Focused",
    description:
      "Every campaign is built around one question: does this make you money.",
  },
  {
    icon: TrendingUp,
    title: "Transparent Reporting",
    description: "Real-time dashboards. No vague monthly recaps, no jargon.",
  },
  {
    icon: Award,
    title: "Certified Experts",
    description:
      "Meta, Google, and TikTok certified specialists — not generalists.",
  },
  {
    icon: Grid3x3,
    title: "Data Driven",
    description:
      "Decisions are made from performance data, not opinions or trends.",
  },
  {
    icon: Users,
    title: "Growth Partner",
    description:
      "We operate as an extension of your team, not a vendor sending invoices.",
  },
  {
    icon: MessageCircle,
    title: "Dedicated Support",
    description:
      "Direct access to your strategist — no ticket queues, no runaround.",
  },
];

export type CaseStudy = {
  slug: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  metrics: { value: string; label: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "tax-filing",
    tag: "Lead Generation · US",
    title: "Tax Filing & Bookkeeping Services",
    description:
      "724 verified leads for a US tax filing and bookkeeping firm across English and Spanish audiences, run live in Meta Ads Manager.",
    image: "/images/case-studies/tax-filing.jpg",
    imageAlt:
      "Live Meta Ads Manager dashboard for tax filing and bookkeeping lead generation campaign",
    metrics: [
      { value: "724", label: "Total Leads" },
      { value: "$11.80", label: "Cost/Lead" },
      { value: "$8,543", label: "Ad Spend" },
    ],
  },
  {
    slug: "ecommerce-cpp",
    tag: "E-commerce · US",
    title: "E-commerce Sales & Traffic",
    description:
      "67 website purchases driven at a cost per purchase 76% lower than the industry benchmark.",
    image: "/images/case-studies/ecommerce-cpp.jpg",
    imageAlt: "E-commerce campaign dashboard showing cost per purchase",
    metrics: [
      { value: "$5.49", label: "Avg. CPP" },
      { value: "67", label: "Purchases" },
      { value: "-76%", label: "vs Benchmark" },
    ],
  },
  {
    slug: "lead-generation",
    tag: "Lead Generation · US",
    title: "High-Volume On-Facebook Leads",
    description:
      "167 high-quality leads generated for a US marketing consulting agency at an efficient cost per lead.",
    image: "/images/case-studies/lead-generation.jpg",
    imageAlt: "Lead generation campaign dashboard",
    metrics: [
      { value: "167", label: "Total Leads" },
      { value: "$18.76", label: "Cost/Lead" },
      { value: "100%", label: "On-platform" },
    ],
  },
  {
    slug: "messaging-conversions",
    tag: "Messaging · Pakistan",
    title: "Messaging Conversions",
    description:
      "235 messaging conversations started at a low cost, feeding directly into the sales funnel.",
    image: "/images/case-studies/messaging-conversions.jpg",
    imageAlt: "Messaging campaign dashboard",
    metrics: [
      { value: "235", label: "Conversations" },
      { value: "Rs23.74", label: "Cost/Conv." },
      { value: "Direct", label: "Sales funnel" },
    ],
  },
  {
    slug: "appointments",
    tag: "Messaging · Beauty",
    title: "Appointments via Messaging",
    description:
      "35 direct messaging conversations converted into booked appointments for a beauty salon.",
    image: "/images/case-studies/appointments.jpg",
    imageAlt: "Appointment booking dashboard",
    metrics: [
      { value: "35", label: "Appointments" },
      { value: "Rs45.18", label: "Cost/Conv." },
      { value: "Beauty", label: "Industry" },
    ],
  },
];

export type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    description: "We audit your store, data, and market position.",
  },
  {
    number: "02",
    title: "Research",
    description: "We study customers, competitors, and category.",
  },
  {
    number: "03",
    title: "Strategy",
    description: "A channel roadmap tied to revenue targets.",
  },
  {
    number: "04",
    title: "Implementation",
    description: "Campaigns and tracking, built right the first time.",
  },
  {
    number: "05",
    title: "Optimization",
    description: "We test and refine — weekly, not quarterly.",
  },
  {
    number: "06",
    title: "Scale",
    description: "Profitable channels get scaled aggressively.",
  },
];

export const industries: string[] = [
  "Fashion",
  "Activewear",
  "Beauty",
  "Supplements",
  "Jewelry",
  "Home Decor",
  "Electronics",
  "Local Businesses",
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Kafix gave us clarity we never had — every dollar spent has a clear reason behind it now.",
    name: "[Name]",
    role: "Founder, [Brand]",
  },
  {
    quote:
      "They rebuilt our store and our ad performance in the same breath. Revenue nearly doubled.",
    name: "[Name]",
    role: "CMO, [Brand]",
  },
  {
    quote:
      "Finally an agency that reports in numbers I actually understand and trust.",
    name: "[Name]",
    role: "Owner, [Brand]",
  },
];

export type FAQItem = {
  question: string;
  answer: string;
};

export const faqs: FAQItem[] = [
  {
    question: "How quickly will I see results from Meta or Google Ads?",
    answer:
      "Most brands see meaningful data within 2–3 weeks and clear performance trends within the first 60 days. Paid advertising is a compounding process — early weeks are about testing and learning, later weeks are about scaling what works.",
  },
  {
    question: "Do I need a big budget to get started?",
    answer:
      "No. We tailor strategy to your budget and growth stage. What matters more than budget size is having clean tracking and a store ready to convert traffic.",
  },
  {
    question: "What makes Kafix different from other agencies?",
    answer:
      "We operate like a growth partner, not a vendor. Every strategy is tied to revenue, every report is transparent, and every campaign is built and optimized by certified specialists — not outsourced or templated.",
  },
  {
    question: "Do you work with brands outside the US?",
    answer:
      "Yes. While our primary focus is US-based Shopify brands, we also work with brands in Canada, Australia, and the UK.",
  },
  {
    question:
      "Can you redesign my existing Shopify store, or only build new ones?",
    answer:
      "Both. We audit existing stores for conversion blockers and rebuild or optimize sections — from full redesigns to targeted landing page builds.",
  },
  {
    question: "How do you measure success?",
    answer:
      "Through metrics that actually reflect business health: ROAS, conversion rate, customer acquisition cost, and revenue growth — not likes, impressions, or reach alone.",
  },
  {
    question: "What platforms do you specialize in?",
    answer:
      "Meta (Facebook and Instagram), Google Ads, TikTok Ads, and Klaviyo for email — all backed by GA4 and Meta Pixel tracking infrastructure.",
  },
  {
    question: "Is there a minimum contract length?",
    answer:
      "We recommend a 3-month minimum to allow campaigns to reach statistical significance, but there are no long-term lock-in contracts beyond that.",
  },
  {
    question: "Will I have direct access to the person managing my account?",
    answer:
      "Yes. You'll work directly with your strategist — no account managers acting as a layer between you and the person doing the work.",
  },
  {
    question: "What happens during the free strategy call?",
    answer:
      "We review your current store and ad performance (if any), identify quick-win opportunities, and outline what a growth strategy could look like for your brand. No pressure, no obligation.",
  },
];

export type GrowthMonth = {
  label: string;
  sales: string;
  image: string;
  imageAlt: string;
};

export const growthStory = {
  headline: "From $3.4K to $22.1K in 90 Days",
  subheadline:
    "A Shopify store in a tightly regulated, age-gated category — scaled through disciplined Meta Ads management, month over month, with no shortcuts.",
  stats: [
    { value: "9.86x", label: "ROAS on Meta ad spend" },
    { value: "$22,149", label: "Shopify sales in month three" },
    { value: "$2,247", label: "Total Meta ad spend" },
    { value: "+93%", label: "Sales growth, month three" },
  ],
  months: [
    {
      label: "April",
      sales: "$3.4K",
      image: "/images/growth-story/april.jpg",
      imageAlt: "April Shopify sales dashboard",
    },
    {
      label: "May",
      sales: "$11.7K",
      image: "/images/growth-story/may.jpg",
      imageAlt: "May Shopify sales dashboard",
    },
    {
      label: "June",
      sales: "$22.1K",
      image: "/images/growth-story/june.jpg",
      imageAlt: "June Shopify sales dashboard",
    },
  ] satisfies GrowthMonth[],
  connectors: ["+238%", "+93%"],
};

export const heroStats = [
  { label: "Total Sales", value: "$28.7K", sub: "↑ 71.7%" },
  { label: "Overall ROAS", value: "5.0x", sub: "284 orders" },
  { label: "Conv. Rate", value: "1.54%", sub: "↑ 558%" },
];

export const proofStats = [
  { value: "$28.7K", label: "Gross sales driven" },
  { value: "5.0x", label: "Overall ROAS" },
  { value: "284", label: "Orders generated" },
  { value: "71.7%", label: "Sales growth period over period" },
];
