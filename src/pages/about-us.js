'use strict';

const { pageHero, mediaSplit, proseSplit, photoCards, cardGrid, valueCards, faq } = require('../components');

module.exports = {
  title: 'About Us | MT5 White Label Technology Specialists',
  description:
    'Meet the team behind our MT5 white label solutions. We help forex brokers and prop firms launch and grow with branded MetaTrader 5, liquidity, CRM and licensing support.',
  shareTitle: 'About Us',
  sections: [
    pageHero({
      eyebrow: 'About us',
      title: 'About Us',
      lead: 'We started with a simple observation. Too many good brokerage ideas were stalling, not because the founders lacked skill or clients, but because the technology side was fragmented, expensive and hard to manage. One company for the platform, another for liquidity, another for the CRM, another for payments, and nobody responsible for making it all work together.',
      more: `<p>We set out to change that. Today we're an <strong>MT5 white label provider</strong> focused on one goal: giving brokers a complete, reliable MetaTrader 5 setup they can launch quickly, control fully and grow with confidence.</p>`,
      photos: [
        {
          src: '/images/banners/trading-screens-art.webp',
          alt: 'Illustration of trading charts on dark screens',
          width: 1000,
          height: 1000,
        },
        {
          src: '/images/banners/stock-chart-laptop.webp',
          alt: 'Laptop showing a stock market chart',
          width: 960,
          height: 633,
        },
      ],
    }),
    mediaSplit({
      title: 'What We Do',
      intro: `<p>We help forex brokers, prop trading firms and fintech businesses build and run their trading operations on MetaTrader 5. That covers:</p>`,
      items: [
        'Branded MT5 white label environments with Manager and Administrator access',
        'Liquidity and bridge connectivity across multiple asset classes',
        'Risk management tools for A-book, B-book and hybrid models',
        'Broker CRM and client area integration',
        'Payment provider onboarding and integration',
        'Plugins for copy trading, PAMM and MAM, prop firm rules and compliance',
        'Licensing guidance and support across offshore, regional and tier-one jurisdictions',
        'Ongoing technical support, monitoring and upgrades',
      ],
      after: '<p>Everything is planned together, so your platform, systems and licence line up from the start.</p>',
    }),
    proseSplit({
      title: 'Why We Focus on MT5',
      text: `<p>MetaTrader 5 is where the industry is heading. It supports multiple asset classes, offers both hedging and netting accounts, gives traders more advanced tools and is the platform MetaQuotes actively develops. By focusing on MT5, we can go deeper on configuration, integrations and performance than a provider trying to cover every platform at once.</p>`,
    }),
    photoCards({
      title: 'How We Work',
      cards: [
        {
          title: 'We Start With Your Business',
          text: 'Before we talk about servers or settings, we want to understand your clients, markets, business model and plans. The right setup for a prop firm looks very different from the right setup for a regional ECN broker.',
          photo: {
            src: '/images/banners/data-center-servers.webp',
            alt: 'Rows of servers in a data centre',
            width: 874,
            height: 576,
          },
        },
        {
          title: 'We Build the Whole Picture',
          text: 'Platform, liquidity, risk, CRM, payments and plugins are designed as one system. That avoids the gaps and conflicts that appear when every part comes from a different supplier.',
          photo: {
            src: '/images/banners/mobile-trading-app.webp',
            alt: 'Smartphone showing a finance app',
            width: 641,
            height: 641,
          },
        },
        {
          title: 'We Tell You the Truth',
          text: "If a feature isn't right for your model, if a timeline isn't realistic, or if a cheaper option would serve you better, we'll say so. Honest advice early saves money and frustration later.",
          photo: {
            src: '/images/banners/city-skyline.webp',
            alt: 'City skyline with a business district',
            width: 666,
            height: 666,
          },
        },
        {
          title: 'We Stay With You',
          text: "Launch day isn't the end of the relationship. We provide ongoing support, monitoring, platform updates and help adding new markets, products and features as you grow.",
          photo: {
            src: '/images/banners/office-desk-computer.webp',
            alt: 'Person working at a desktop computer',
            width: 1500,
            height: 1000,
          },
        },
      ],
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/team-meeting.webp',
        alt: 'Business team meeting around a table',
        width: 960,
        height: 633,
      },
      title: 'Who We Work With',
      items: [
        '<strong>New brokers</strong> launching their first brand',
        '<strong>Growing brokers</strong> moving up from grey label setups or adding MT5',
        '<strong>Established groups</strong> running multiple entities and jurisdictions',
        '<strong>Prop trading firms</strong> needing branded MT5 accounts and automated challenge rules',
        '<strong>Introducing brokers</strong> ready to launch under their own name',
        '<strong>Fintech companies</strong> adding trading to existing products',
      ],
    }),
    cardGrid({
      title: 'What Our Clients Can Expect',
      cards: [
        {
          shape: 18,
          title: 'Reliability',
          text: "Stable infrastructure, careful testing before launch and monitoring once you're live.",
        },
        {
          shape: 19,
          title: 'Control',
          text: 'Your own trading conditions, account types, routing rules and branding, managed through MT5 Manager and Administrator access.',
        },
        {
          shape: 20,
          title: 'Speed',
          text: 'A coordinated setup process that gets most white labels live within weeks.',
        },
        {
          shape: 21,
          title: 'Clarity',
          text: 'Clear scopes, transparent costs and a single point of contact who knows your project.',
        },
        {
          shape: 22,
          title: 'Responsiveness',
          text: 'Technical support that understands brokerage operations and responds when it matters, especially during busy market sessions.',
        },
      ],
    }),
    valueCards({
      title: 'Our Values',
      cards: [
        {
          title: 'Partnership Over Transactions',
          shape: 23,
          text: "We measure success by how well our clients' businesses grow, not by how many add-ons we sell.",
        },
        {
          title: 'Doing Things Properly',
          shape: 24,
          text: "We operate within MetaQuotes' terms, follow good security practice and build setups that stand up to regulatory review.",
        },
        {
          title: 'Practical Expertise',
          shape: 25,
          text: 'Our team combines platform engineering, dealing, risk, compliance and marketing experience, so advice is grounded in how brokerages actually run.',
        },
        {
          title: 'Continuous Improvement',
          text: 'Markets, regulations and technology keep changing. We keep improving our tools and processes so our clients stay ahead.',
        },
      ],
      photo: 'bg-[url(../images/banners/business-planning-desk.webp)]',
    }),
    proseSplit({
      title: 'Beyond the Platform',
      text: `<p>Technology is only part of building a brokerage. That's why we also support clients with licensing guidance, payment provider introductions, website and branding, and marketing that brings in funded clients. You can use as much or as little of this support as you need.</p>`,
    }),
    faq({
      items: [
        {
          question: 'What kind of company are you?',
          answer:
            "We're a brokerage technology provider specialising in MetaTrader 5 white label solutions and the systems that surround them.",
        },
        {
          question: 'Do you only work with new brokers?',
          answer: 'No. We work with startups, growing brokers, multi-entity groups, prop firms and fintech companies.',
        },
        {
          question: 'Do you help with licensing?',
          answer:
            'Yes. We guide brokers on jurisdiction choice and support licence applications alongside the technology setup.',
        },
        {
          question: 'Can you support brokers in different regions?',
          answer:
            'Yes. We work with brokers serving clients across Asia, the Middle East, Africa, Latin America and Europe.',
        },
        {
          question: 'What happens after launch?',
          answer:
            'We provide ongoing technical support, monitoring, updates and help with new features, products and markets.',
        },
      ],
      title: 'FAQs',
    }),
  ],
};
