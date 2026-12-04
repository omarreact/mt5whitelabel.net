'use strict';

const { pageHero, proseSplit, cardGrid, mediaSplit, cardSteps, tableSection, faq, cta } = require('../components');

module.exports = {
  title: 'MT4 White Label for Forex Brokers | mt5whitelabel.net',
  description:
    'Give your traders the MetaTrader 4 platform they already know, branded as your own and ready to go live in weeks.',
  shareTitle: 'MT4 White Label Solutions for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'MT4 White Label',
      muted: 'for Forex Brokers',
      title: 'MT4 White Label Solutions',
      lead: 'Give your traders the MetaTrader 4 platform they already know, branded as your own and ready to go live in weeks.',
      buttons: [
        { label: 'Request a Quote', href: '/pages/contact-us.html' },
        { label: 'Book a Demo', href: '/pages/contact-us.html' },
      ],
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
    proseSplit({
      title: 'The Platform Millions of Traders Still Use Every Day',
      text: `<p>MT4 has been around for nearly two decades, and plenty of traders still won't switch. They've built their strategies on it, they rely on Expert Advisors written for it, and they know every menu by heart. If your target market is forex-focused traders, offering MT4 makes it easier to win them over.</p>
<p>Our <strong>MT4 white label</strong> solution lets you offer that platform under your own brand. MetaQuotes no longer sells new MT4 server licences, so a white label is now the practical way for a new broker to get onto MT4. We supply the infrastructure, setup and support. You run the brokerage.</p>`,
    }),
    cardGrid({
      title: "What's Included",
      cols: 4,
      cards: [
        {
          shape: 6,
          title: 'Branded MT4 Terminals',
          text: "Desktop, WebTrader, iOS and Android apps with your company name and logo. Your clients download your platform, not someone else's.",
        },
        {
          shape: 7,
          title: 'Manager and Administrator Access',
          text: 'Open accounts, set up groups, change leverage, adjust spreads and monitor client activity from your own MT4 Manager.',
        },
        {
          shape: 8,
          title: 'Liquidity Connectivity',
          text: 'Bridge integration with reliable liquidity providers for forex majors, minors, exotics, metals and CFDs.',
        },
        {
          shape: 9,
          title: 'Risk Management Tools',
          text: 'A-book, B-book and hybrid routing, with exposure monitoring so you always know where your risk sits.',
        },
        {
          shape: 10,
          title: 'Expert Advisor Compatibility',
          text: 'Full support for MQL4 EAs, custom indicators and scripts, which matters a lot to algo traders deciding where to open an account.',
        },
        {
          shape: 11,
          title: "CRM, Trader's Room and Payments",
          text: 'Client onboarding, KYC checks, deposits, withdrawals and IB commissions, all connected to your MT4 server.',
        },
        {
          shape: 12,
          title: 'Reliable Hosting',
          text: 'Servers in major financial data centres to keep latency low and uptime high.',
        },
        {
          shape: 13,
          title: 'Technical Support',
          text: 'People who know MT4 inside out, available when something needs fixing.',
        },
      ],
    }),
    mediaSplit({
      title: 'Why Offer MT4 to Your Clients?',
      intro: '<p>MT5 is the newer platform, but MT4 still has real advantages for some brokers:</p>',
      items: [
        `<strong>A massive EA library.</strong> Thousands of trading robots and indicators are built only for MQL4.`,
        '<strong>Familiarity.</strong> Experienced forex traders often want MT4 and nothing else.',
        `<strong>A lighter platform.</strong> It runs smoothly even on older computers and slower connections.`,
        '<strong>A huge community.</strong> Tutorials, forums and coders are easy to find.',
      ],
      after: `<p>Many brokers offer both MT4 and MT5 so they don't lose a trader over platform preference. We can set up either one, or both together.</p>`,
    }),
    cardSteps({
      title: 'Getting Started',
      cards: [
        { title: 'Discovery Call', text: 'We learn about your business, target regions, instruments and budget.' },
        { title: 'Platform Branding', text: 'Your logo and brand details go onto every terminal and download link.' },
        {
          title: 'Server Configuration',
          text: 'We set up symbols, trading conditions, account types and groups based on your plan.',
        },
        {
          title: 'Integrations and Testing',
          text: 'Liquidity, CRM and payment gateways get connected, then we test every step a client goes through.',
        },
        { title: 'Launch', text: 'Your brokerage goes live, and we keep supporting you after launch.' },
      ],
      outro: '<p><strong>Most MT4 white label setups go live in 2 to 4 weeks.</strong></p>',
    }),
    tableSection({
      title: 'MT4 vs MT5 White Label: Which Is Right for You?',
      table: {
        columns: ['MT4 White Label', 'MT5 White Label'],
        rows: [
          ['Main focus', 'Forex and CFDs', 'Multi-asset, including stocks and futures'],
          ['EA ecosystem', 'Very large (MQL4)', 'Growing (MQL5)'],
          ['Account modes', 'Hedging', 'Hedging and netting'],
          ['Timeframes', '9', '21'],
          ['Best for', 'Forex-focused traders and EA users', 'Brokers offering a wider range of assets'],
        ],
      },
      outro: `<p>Still not sure? Most of our clients can't decide straight away either. Tell us who your traders are and we'll give you an honest recommendation.</p>`,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/data-center-servers.webp',
        alt: 'Rows of servers in a data centre',
        width: 874,
        height: 576,
      },
      title: 'Built for Brokers Like You',
      items: [
        '<strong>New forex brokers</strong> who want a proven platform with no licence hassle',
        '<strong>IBs moving up</strong> to their own brokerage',
        '<strong>Brokers targeting EA traders</strong> who depend on MQL4 tools',
        '<strong>Existing MT5 brokers</strong> adding MT4 to win back traders who prefer it',
        '<strong>Regional brokers</strong> serving markets where MT4 is still the default',
      ],
    }),
    proseSplit({
      title: 'Why Brokers Work With Us',
      text: `<p>You get a stable MT4 setup, clear pricing and a support team that actually responds. We don't push add-ons you don't need, and when you're ready to grow, whether that means adding MT5, more liquidity or new plugins, we're here to help.</p>`,
    }),
    faq({
      items: [
        {
          question: 'Can I still get MT4 for a new brokerage?',
          answer:
            "Yes. MetaQuotes stopped issuing new MT4 licences, but white label access through an existing licence holder is still available. That's what we provide.",
        },
        {
          question: 'What does an MT4 white label cost?',
          answer:
            "There's usually a setup fee and then a monthly fee. Hosting, liquidity setup and extra plugins all affect the final price. Contact us for a quote.",
        },
        {
          question: "Will my clients' Expert Advisors work?",
          answer:
            'Yes. MQL4 EAs, custom indicators and scripts work on your branded MT4 platform just as they do anywhere else.',
        },
        {
          question: 'Can I offer MT4 and MT5 together?',
          answer:
            'Yes. A lot of brokers run both so they can serve every type of trader. We can set them up side by side with a shared CRM.',
        },
        {
          question: 'Is MT4 being shut down?',
          answer:
            "MT4 is no longer sold as a new licence, but it's still widely used across the industry. If you're worried about the long term, running MT4 and MT5 together gives you an easy way to move clients over later.",
        },
        {
          question: 'How long does setup take?',
          answer: 'Usually 2 to 4 weeks, depending on how quickly your licensing and payment providers are approved.',
        },
      ],
    }),
    cta({
      title: 'Launch Your MT4 Brokerage Today',
      text: `<p>Your traders want MT4, so give it to them under your own brand. Contact us for a free consultation and a quote built around your business.</p>`,
      buttons: [
        { label: 'Get Started', href: '/pages/contact-us.html' },
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
