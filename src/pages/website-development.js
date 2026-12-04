'use strict';

const { pageHero, proseSplit, cardGrid, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Forex Broker Website Development | mt5whitelabel.net',
  description:
    'Fast, secure, conversion-focused websites built for forex brokers, prop firms and trading businesses, designed to turn visitors into funded clients.',
  shareTitle: 'Forex Broker Website Development',
  sections: [
    pageHero({
      eyebrow: 'Website Development',
      title: 'Forex Broker Website Development',
      lead: 'Fast, secure, conversion-focused websites built for forex brokers, prop firms and trading businesses, designed to turn visitors into funded clients.',
      buttons: [
        { label: 'Get a Website Quote', href: '/pages/contact-us.html' },
        { label: 'See Our Work', href: '/pages/contact-us.html' },
      ],
      photos: [
        {
          src: '/images/banners/mobile-trading-app.webp',
          alt: 'Smartphone showing a finance app',
          width: 641,
          height: 641,
        },
        {
          src: '/images/banners/city-skyline.webp',
          alt: 'City skyline with a business district',
          width: 666,
          height: 666,
        },
      ],
    }),
    proseSplit({
      title: 'Your Website Is Your Best Salesperson',
      text: `<p>Before a trader ever opens an account, they judge your brokerage by your website. If it loads slowly, looks dated or makes it hard to find spreads and account types, they'll leave and open an account somewhere else. In a crowded market, first impressions count.</p>
<p>Our <strong>forex website development</strong> service builds sites that look professional, load quickly and guide visitors toward registration. Every page is designed with traders in mind and built to meet the compliance requirements that come with running a regulated brokerage.</p>`,
    }),
    cardGrid({
      title: 'What We Build',
      cards: [
        {
          shape: 9,
          title: 'Broker Websites',
          text: 'Full websites for retail and institutional brokers, with account types, trading conditions, platforms, instruments, education and legal pages.',
        },
        {
          shape: 10,
          title: 'Prop Firm Websites',
          text: 'Challenge plans, rules, payout details, FAQs and checkout flows designed to convert traders into evaluation buyers.',
        },
        {
          shape: 11,
          title: 'Landing Pages',
          text: 'Focused pages for campaigns, promotions, new markets or IB partners.',
        },
        {
          shape: 12,
          title: 'IB and Partner Portals',
          text: 'Pages that explain your partner programme and make it easy for introducers to sign up.',
        },
        {
          shape: 13,
          title: 'Multilingual Sites',
          text: 'Fully translated websites for the regions you target, with language switching and local content.',
        },
      ],
    }),
    mediaSplit({
      title: 'Features Built for Brokers',
      items: [
        '<strong>Live price feeds and tickers</strong> showing real-time quotes',
        '<strong>Trading conditions tables</strong> for spreads, swaps, leverage and commissions',
        '<strong>Economic calendar and market news</strong> widgets',
        '<strong>Account comparison pages</strong> that help visitors choose the right account',
        "<strong>Registration and login integration</strong> with your CRM and trader's room",
        '<strong>Platform download pages</strong> for MT4, MT5, web and mobile',
        '<strong>Education hubs</strong> with guides, glossaries and tutorials',
        '<strong>Compliance-ready legal pages</strong>, risk warnings and cookie consent',
        '<strong>Live chat integration</strong> for instant support',
      ],
    }),
    proseSplit({
      title: 'Design That Builds Trust',
      text: `<p>Traders are handing you their money, so your site needs to feel safe and credible. We use clean layouts, clear messaging and careful use of regulatory information to build confidence. Your brand, licence details and risk disclosures are presented clearly, so the site is honest about risk and still makes it easy to sign up.</p>`,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/office-desk-computer.webp',
        alt: 'Person working at a desktop computer',
        width: 1500,
        height: 1000,
      },
      title: 'Built for Speed and Security',
      items: [
        'Mobile-first design that works on any screen',
        'Fast loading on slower connections in emerging markets',
        'SSL, firewall protection and secure hosting',
        'Regular backups and security updates',
        'Clean code that search engines can easily read',
      ],
    }),
    cardSteps({
      title: 'Our Process',
      badge: '<strong>Typical timeline: 4 to 8 weeks</strong>, depending on size and integrations.',
      cards: [
        { title: 'Discovery', text: 'We learn about your brand, target clients, regulators and goals.' },
        {
          title: 'Sitemap and Content Plan',
          text: 'We plan every page and the journey from visitor to registered client.',
        },
        { title: 'Design', text: "You review homepage and key page designs, and we refine them until they're right." },
        { title: 'Development', text: 'We build the site, connect your CRM and add live data feeds and tools.' },
        { title: 'Testing', text: 'We check every page, form and integration across browsers and devices.' },
        { title: 'Launch and Support', text: 'Your site goes live, and we provide ongoing updates and maintenance.' },
      ],
    }),
    faq({
      items: [
        {
          question: 'What does forex website development include?',
          answer: `<strong>Forex website development</strong> covers design, development, CRM integration, live price feeds, legal pages, multilingual setup and launch support for brokerage websites.`,
        },
        {
          question: 'Can the site connect to my CRM?',
          answer: "Yes. Registration and login forms can connect directly to your CRM and trader's room.",
        },
        {
          question: 'Can you write the content too?',
          answer:
            'Yes. We can write website copy, legal page structure and education content, reviewed by your compliance team.',
        },
        {
          question: 'Will I be able to update the site myself?',
          answer: 'Yes. We build on easy-to-use content management systems so your team can make updates.',
        },
        {
          question: 'Do you build multilingual websites?',
          answer: 'Yes. We can build and manage sites in multiple languages.',
        },
        {
          question: 'How much does it cost?',
          answer: 'It depends on the number of pages, languages and integrations. Contact us for a quote.',
        },
      ],
    }),
    cta({
      title: 'Build a Website That Brings in Traders',
      text: `<p>Your website should work as hard as your sales team. Talk to us about a site that looks great, builds trust and turns visitors into funded clients.</p>`,
      buttons: [
        { label: 'Get Started', href: '/pages/contact-us.html' },
        { label: 'Request a Quote', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
