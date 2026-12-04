'use strict';

const { pageHero, proseSplit, cardGrid, mediaSplit, cardSteps, tableSection, faq, cta } = require('../components');

module.exports = {
  title: 'MT5 White Label Platform for Brokers | mt5whitelabel.net',
  description: 'Launch your own branded MetaTrader 5 brokerage in weeks, without paying for a full platform licence.',
  shareTitle: 'MT5 White Label Solutions for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'MT5 White Label',
      muted: 'for Forex Brokers',
      title: 'MT5 White Label Solutions',
      lead: 'Launch your own branded MetaTrader 5 brokerage in weeks, without paying for a full platform licence.',
      buttons: [
        { label: 'Get a Free Quote', href: '/pages/contact-us.html' },
        { label: 'Book a Demo', href: '/pages/contact-us.html' },
      ],
      photos: [
        {
          src: '/images/banners/stock-chart-laptop.webp',
          alt: 'Laptop showing a stock market chart',
          width: 960,
          height: 633,
        },
        {
          src: '/images/banners/data-center-servers.webp',
          alt: 'Rows of servers in a data centre',
          width: 874,
          height: 576,
        },
      ],
    }),
    proseSplit({
      title: 'Your Brand, Running on MetaTrader 5',
      text: `<p>Building a brokerage from scratch takes time, money and a tech team most startups don't have. Our <strong>MT5 white label</strong> solution handles that part for you. Your clients get a fully branded MetaTrader 5 platform on desktop, web and mobile, and you stay focused on bringing in traders and growing the business.</p>
<p>We look after the server, the integrations and the day-to-day technical work. You decide the spreads, leverage, instruments and how your brokerage runs.</p>`,
    }),
    cardGrid({
      title: 'What You Get',
      cols: 4,
      cards: [
        {
          shape: 7,
          title: 'Fully Branded MT5 Terminals',
          text: 'Your logo, company name and colours on every terminal: Windows, Mac, WebTrader, iOS and Android. Clients only ever see your brand.',
        },
        {
          shape: 8,
          title: 'MT5 Manager and Admin Access',
          text: 'Create account groups, set symbols, adjust spreads and leverage, and manage clients yourself, without waiting on anyone else.',
        },
        {
          shape: 9,
          title: 'Liquidity Bridge Integration',
          text: 'Connect with tier-1 and tier-2 liquidity providers across forex, metals, indices, commodities, stocks and crypto CFDs.',
        },
        {
          shape: 10,
          title: 'Flexible Execution Models',
          text: 'Run A-book, B-book or a hybrid model. Change it as your client base and risk appetite grow.',
        },
        {
          shape: 11,
          title: "CRM and Trader's Room",
          text: 'Client registration, KYC, deposits, withdrawals and IB tracking, all linked directly to your MT5 server.',
        },
        {
          shape: 12,
          title: 'Payment Gateway Setup',
          text: 'Cards, bank wires, e-wallets, local payment methods and crypto, connected and tested before launch.',
        },
        {
          shape: 13,
          title: 'Low-Latency Hosting',
          text: 'Servers in top data centres such as LD4, NY4 and TY3, so orders execute fast and the platform stays stable.',
        },
        {
          shape: 14,
          title: 'Ongoing Support',
          text: "A real technical team that knows MT5 well and doesn't leave you waiting days for an answer.",
        },
      ],
    }),
    mediaSplit({
      title: 'Why Brokers Choose MT5',
      intro: `<p>MetaQuotes stopped selling new MT4 licences years ago, so MT5 is now the platform new brokers build on. It also gives your traders a lot more to work with:</p>`,
      items: [
        'Multi-asset trading on a single platform',
        'Hedging and netting account modes',
        '21 timeframes and depth of market',
        'A faster, multi-threaded strategy tester for algo traders',
        'A built-in economic calendar',
      ],
      after: `<p>Traders who get better tools tend to stay longer, and for a broker, that retention matters more than almost anything else.</p>`,
    }),
    cardSteps({
      title: 'How It Works',
      badge: '<strong>Typical launch time: 2 to 4 weeks.</strong>',
      cards: [
        { title: 'Consultation', text: 'We go over your target markets, instruments, licensing and budget.' },
        {
          title: 'Branding and Configuration',
          text: 'Your terminals get branded, and symbols, groups, spreads and leverage are set to your specifications.',
        },
        { title: 'Integrations', text: "We connect your liquidity bridge, CRM, trader's room and payment providers." },
        {
          title: 'Testing',
          text: 'We run the full client journey from sign-up to withdrawal and fix anything that breaks along the way.',
        },
        {
          title: 'Go Live',
          text: 'Your brokerage opens to real clients, and our support team stays with you after launch.',
        },
      ],
    }),
    tableSection({
      title: 'White Label vs Full MT5 Licence',
      table: {
        columns: ['MT5 White Label', 'Full MT5 Licence'],
        rows: [
          ['Upfront cost', 'Low', 'Very high'],
          ['Time to launch', '2 to 4 weeks', 'Several months'],
          ['Server ownership', 'Shared with provider', 'Fully yours'],
          ['Tech team needed', 'No', 'Yes'],
          ['Best for', 'Startups and growing brokers', 'Established, high-volume brokers'],
        ],
      },
      outro: `<p>Most brokers start with a white label, prove their model, and move to a full licence once volumes justify the cost. We can help with that move when you're ready.</p>`,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/mobile-trading-app.webp',
        alt: 'Smartphone showing a finance app',
        width: 641,
        height: 641,
      },
      title: "Who It's For",
      items: [
        '<strong>Startup brokers</strong> entering the market on a sensible budget',
        '<strong>Introducing brokers</strong> ready to run their own brokerage',
        '<strong>Prop trading firms</strong> that need a reliable MT5 setup for evaluations',
        '<strong>Fund and asset managers</strong> who want a branded platform for their investors',
        '<strong>Fintech companies</strong> adding trading to an existing product',
      ],
    }),
    proseSplit({
      title: 'Why mt5whitelabel.net',
      text: `<p>We only work on MetaTrader 5 brokerage technology. That focus means faster setup, fewer surprises and support from people who understand how a brokerage actually runs, from the dealing desk to the back office. Our pricing is clear, there are no hidden fees, and you're never locked in if you later outgrow the white label.</p>`,
    }),
    faq({
      items: [
        {
          question: 'What is an MT5 white label?',
          answer:
            "It's a branded version of MetaTrader 5 that runs on a provider's main server licence. You run the brokerage under your own name without buying a full licence from MetaQuotes.",
        },
        {
          question: 'How much does an MT5 white label cost?',
          answer:
            "There's usually a one-time setup fee and then a monthly fee. The final price depends on add-ons, liquidity setup and hosting. Contact us for a quote based on what you need.",
        },
        {
          question: 'Do I need a licence to start a brokerage?',
          answer:
            'In most cases, yes. The rules depend on where you operate and who you serve. Many brokers start with an offshore licence, and we can point you to the right options.',
        },
        {
          question: 'Can I choose my own liquidity provider?',
          answer: 'Yes. We can connect you to the providers we work with, or integrate the one you already use.',
        },
        {
          question: 'Can I add copy trading or PAMM later?',
          answer:
            'Yes. Copy trading, PAMM, MAM, IB tools and extra risk plugins can be added at any time after launch.',
        },
        {
          question: 'Can I move to a full MT5 licence later?',
          answer:
            "Yes. Once your volumes grow, we'll help you plan the migration with as little disruption to clients as possible.",
        },
      ],
    }),
    cta({
      title: 'Ready to Launch Your Brokerage?',
      text: `<p>Skip the long build and the heavy upfront costs. Tell us about your plans and we'll put together a setup and quote that fit them.</p>`,
      buttons: [
        { label: 'Get a Free Quote', href: '/pages/contact-us.html' },
        { label: 'Talk to Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
