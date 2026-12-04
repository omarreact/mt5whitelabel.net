'use strict';

const { pageHero, proseSplit, cardGrid, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'SEO Services for Forex Brokers | mt5whitelabel.net',
  description:
    'Get found by traders searching for brokers, platforms and trading conditions, with SEO built for one of the most competitive niches online.',
  shareTitle: 'SEO Services for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'Website SEO',
      muted: 'for Forex Brokers',
      title: 'SEO Services',
      lead: 'Get found by traders searching for brokers, platforms and trading conditions, with SEO built for one of the most competitive niches online.',
      buttons: [
        { label: 'Get an SEO Audit', href: '/pages/contact-us.html' },
        { label: 'Talk to an Expert', href: '/pages/contact-us.html' },
      ],
      photos: [
        { src: '/images/banners/abstract-teal-waves.webp', alt: '', width: 1000, height: 1000 },
        {
          src: '/images/banners/trading-screens-art.webp',
          alt: 'Illustration of trading charts on dark screens',
          width: 1000,
          height: 1000,
        },
      ],
    }),
    proseSplit({
      title: "Paid Ads Are Restricted. Organic Traffic Isn't.",
      text: `<p>Advertising a forex brokerage is harder than it used to be. Many ad platforms restrict financial services, require certifications or block brokers in certain regions entirely. That makes organic search one of the most valuable long-term sources of new clients.</p>
<p>Our <strong>forex SEO services</strong> help your website rank for the searches traders actually make, from "best forex broker in Malaysia" to "low spread ECN account". We focus on traffic that converts into registrations and deposits, not just visitors.</p>`,
    }),
    cardGrid({
      title: "What's Included",
      cols: 4,
      cards: [
        {
          shape: 9,
          title: 'SEO Audit',
          text: "A full review of your website's technical health, content, rankings and backlinks, with a clear list of fixes.",
        },
        {
          shape: 10,
          title: 'Keyword Research',
          text: 'We find the searches your target clients use, by country, language and intent, and map them to the right pages.',
        },
        {
          shape: 11,
          title: 'Technical SEO',
          text: 'Site speed, mobile performance, crawlability, structured data, internal linking and multilingual setup.',
        },
        {
          shape: 12,
          title: 'On-Page Optimisation',
          text: 'Titles, headings, meta descriptions, page content and internal links optimised for each target keyword.',
        },
        {
          shape: 13,
          title: 'Content Creation',
          text: 'Trading guides, platform tutorials, market explainers and comparison pages that attract traders and build authority.',
        },
        {
          shape: 14,
          title: 'Local and Multilingual SEO',
          text: 'Ranking in the countries and languages you target, with proper hreflang setup and localised content.',
        },
        {
          shape: 15,
          title: 'Link Building',
          text: 'Earning quality backlinks from relevant finance and trading websites.',
        },
        {
          shape: 16,
          title: 'Reporting',
          text: 'Monthly reports on rankings, traffic, registrations and the work completed.',
        },
      ],
    }),
    mediaSplit({
      title: 'Why Forex SEO Is Different',
      items: [
        `<strong>High competition.</strong> You're up against big brokers, affiliates and comparison sites with large budgets.`,
        `<strong>YMYL standards.</strong> Google holds financial content to higher quality and trust standards.`,
        `<strong>Regulatory limits.</strong> Content must follow your regulator's marketing rules and include proper risk warnings.`,
        '<strong>Multi-country targeting.</strong> Most brokers serve several regions and languages at once.',
      ],
      after: `<p>We build strategies that respect all of these, so your growth lasts and doesn't put your licence at risk.</p>`,
    }),
    cardSteps({
      title: 'Our SEO Process',
      cards: [
        { title: 'Audit and Benchmark', text: 'We review your site, competitors and current rankings.' },
        { title: 'Strategy', text: 'We create a plan with target keywords, content priorities and technical fixes.' },
        { title: 'Technical Fixes', text: 'We fix the issues holding your site back.' },
        { title: 'Content and Optimisation', text: 'We optimise existing pages and publish new content regularly.' },
        { title: 'Authority Building', text: 'We build quality links and mentions to strengthen your domain.' },
        {
          title: 'Measure and Improve',
          text: "We track results monthly and adjust the strategy based on what's working.",
        },
      ],
    }),
    proseSplit({
      title: 'What to Expect',
      text: `<p>SEO takes time. Most brokers start seeing meaningful movement within three to six months, with stronger results building over the following year. We won't promise first-page rankings overnight, but we will show you steady, measurable progress.</p>`,
    }),
    faq({
      items: [
        {
          question: 'What do forex SEO services include?',
          answer: `<strong>Forex SEO services</strong> include audits, keyword research, technical fixes, on-page optimisation, content creation, link building and monthly reporting, tailored to brokerage websites.`,
        },
        {
          question: 'How long until I see results?',
          answer: 'Usually three to six months for early gains, with stronger results over the following year.',
        },
        {
          question: 'Can you guarantee rankings?',
          answer: 'No honest agency can guarantee rankings. We focus on proven methods and transparent reporting.',
        },
        {
          question: 'Do you write content for us?',
          answer: "Yes. Our writers produce trading and finance content that's accurate, readable and compliant.",
        },
        {
          question: 'Can you do SEO in multiple languages?',
          answer: 'Yes. We handle multilingual and multi-country SEO.',
        },
        {
          question: 'How is pricing structured?',
          answer: 'Usually as a monthly retainer, based on your goals, markets and competition.',
        },
      ],
    }),
    cta({
      title: 'Get Found by the Traders Looking for You',
      text: `<p>Organic search brings in clients month after month, without paying for every click. Talk to us about an SEO plan built for your brokerage.</p>`,
      buttons: [
        { label: 'Get a Free Audit', href: '/pages/contact-us.html' },
        { label: 'Contact Us', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
