'use strict';

const { pageHero, proseSplit, cardGrid, tableSection, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'B-Book Risk Management for Forex Brokers | mt5whitelabel.net',
  description:
    'Manage client flow internally with real-time risk tools, smart client profiling and automatic hedging when exposure gets too high.',
  shareTitle: 'B-Book Risk Management Solution for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'B-Book',
      muted: 'for Forex Brokers',
      title: 'B-Book Risk Management Solution',
      lead: 'Manage client flow internally with real-time risk tools, smart client profiling and automatic hedging when exposure gets too high.',
      buttons: [
        { label: 'Book a Demo', href: '/pages/contact-us.html' },
        { label: 'Get Pricing', href: '/pages/contact-us.html' },
      ],
      photos: [
        {
          src: '/images/banners/data-center-servers.webp',
          alt: 'Rows of servers in a data centre',
          width: 874,
          height: 576,
        },
        {
          src: '/images/banners/mobile-trading-app.webp',
          alt: 'Smartphone showing a finance app',
          width: 641,
          height: 641,
        },
      ],
    }),
    proseSplit({
      title: 'Running a B-Book the Right Way',
      text: `<p>Running a <strong>B-book</strong> means your brokerage takes the other side of client trades instead of passing every order to a liquidity provider. Done well, it can improve margins and lower execution costs. Done badly, it can leave you exposed to large losses on a single volatile day.</p>
<p>Doing it well comes down to visibility and control. You need to know exactly where your exposure sits, which clients are consistently profitable, and when to hedge. Our B-book solution gives your dealing desk the tools to manage internal risk responsibly, with clear rules and full oversight.</p>`,
    }),
    proseSplit({
      title: 'How B-Book Execution Works',
      text: `<p>When a client opens a trade, your brokerage acts as the counterparty and fills the order from your own book. The client's profit is your loss, and the client's loss is your gain.</p>
<p>Most brokers don't run a pure B-book. They use a <strong>hybrid model</strong>, keeping some flow internal and sending the rest to liquidity providers based on client profile, trade size or market conditions. Our system is built around that flexibility.</p>`,
    }),
    cardGrid({
      title: 'Key Features',
      cols: 4,
      cards: [
        {
          shape: 12,
          title: 'Real-Time Exposure Dashboard',
          text: 'See net positions by symbol, group and client at a glance, along with live profit and loss across your whole book.',
        },
        {
          shape: 13,
          title: 'Client Profiling',
          text: 'Automatically classify clients by profitability, trading style, holding time and win rate. Spot consistently profitable traders early and route them accordingly.',
        },
        {
          shape: 14,
          title: 'Automated Routing Rules',
          text: 'Set rules that send trades to A-book or B-book based on lot size, symbol, account group, client score or time of day.',
        },
        {
          shape: 15,
          title: 'Auto-Hedging',
          text: 'When exposure on a symbol crosses your limit, the system automatically hedges the excess with your liquidity provider.',
        },
        {
          shape: 16,
          title: 'Partial Hedging',
          text: 'Hedge a set percentage of client flow while keeping the rest internal, so you can balance risk and margin.',
        },
        {
          shape: 17,
          title: 'Toxic Flow Detection',
          text: 'Flags latency arbitrage, news spike trading and other strategies that exploit pricing gaps.',
        },
        {
          shape: 18,
          title: 'Alerts and Notifications',
          text: 'Get instant alerts by email, SMS or dashboard when exposure, losses or unusual activity hit your thresholds.',
        },
        {
          shape: 19,
          title: 'Detailed Reporting',
          text: 'Daily, weekly and monthly reports on book performance, client profitability and hedge effectiveness.',
        },
      ],
    }),
    tableSection({
      title: 'A-Book vs B-Book vs Hybrid',
      table: {
        columns: ['A-Book', 'B-Book', 'Hybrid'],
        rows: [
          ['Who takes the risk', 'Liquidity provider', 'Broker', 'Shared'],
          ['Revenue source', 'Markups and commissions', 'Client trading results', 'Both'],
          ['Market risk to broker', 'Low', 'High', 'Controlled'],
          ['Execution cost', 'Higher', 'Lower', 'Balanced'],
          ['Best for', 'Low risk appetite', 'Strong dealing desk', 'Most brokers'],
        ],
      },
    }),
    mediaSplit({
      title: 'Responsible B-Book Management',
      intro: `<p>A B-book creates a natural conflict of interest, and regulators and clients know that. Brokers who handle it well are transparent and fair. Our system supports that with:</p>`,
      items: [
        'Consistent execution rules applied equally across client groups',
        'Full audit logs of routing decisions and price changes',
        'Execution reports you can share with regulators when needed',
        'Negative balance protection to safeguard clients in fast markets',
      ],
      after: `<p>Our tools are built to help you manage risk, not to disadvantage clients. Fair execution protects your licence and your reputation.</p>`,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/city-skyline.webp',
        alt: 'City skyline with a business district',
        width: 666,
        height: 666,
      },
      title: 'Benefits for Your Brokerage',
      items: [
        "<strong>Better margins</strong> on flow that doesn't need to go to market",
        '<strong>Lower execution costs</strong> with fewer LP commissions',
        '<strong>Controlled risk</strong> through limits, alerts and auto-hedging',
        '<strong>Smarter decisions</strong> based on real client data, not guesswork',
        '<strong>Flexibility</strong> to change your model as markets and your client base shift',
      ],
    }),
    proseSplit({
      title: 'Integrations',
      text: `<ul><li>MT4 and MT5 servers</li><li>Liquidity bridges and LPs for hedging</li><li>Your forex CRM, for client-level data</li><li>Reporting and BI tools</li></ul>`,
      tinted: true,
    }),
    cardSteps({
      title: 'How We Set It Up',
      badge: '<strong>Typical timeline: 2 to 3 weeks.</strong>',
      cards: [
        {
          title: 'Risk Assessment',
          text: 'We review your client base, current execution model, risk appetite and capital.',
        },
        { title: 'Rule Design', text: 'We help you build routing, exposure and hedging rules that fit your business.' },
        { title: 'Integration', text: 'The system connects to your trading server, bridge and LPs.' },
        { title: 'Testing', text: 'Rules are tested in a simulated environment using your historical data.' },
        {
          title: 'Go Live',
          text: 'You start managing your book with live tools, and our team helps fine-tune the rules over the first few weeks.',
        },
      ],
    }),
    faq({
      items: [
        {
          question: 'What is a B-book broker?',
          answer:
            'A B-book broker takes the opposite side of client trades internally instead of passing them to a liquidity provider. The broker carries the market risk on those positions.',
        },
        {
          question: 'Is B-book legal?',
          answer:
            "Yes, in most jurisdictions, as long as the broker follows its regulator's rules on disclosure, best execution and conflict-of-interest management.",
        },
        {
          question: 'What is a hybrid model?',
          answer:
            "It's a mix of A-book and B-book. Some trades stay internal, while others are sent to liquidity providers based on set rules.",
        },
        {
          question: 'Can the system hedge automatically?',
          answer:
            'Yes. You set exposure limits, and the system hedges the excess with your LP once those limits are reached.',
        },
        { question: 'Does it work with MT4 and MT5?', answer: 'Yes. It supports both platforms.' },
        {
          question: 'How much does it cost?',
          answer: 'Pricing depends on your platform, volumes and the features you need. Contact us for a quote.',
        },
      ],
    }),
    cta({
      title: 'Take Control of Your Risk',
      text: `<p>The right tools let you keep more margin without taking on risk you can't see. Talk to us about setting up a B-book or hybrid model that fits your brokerage.</p>`,
      buttons: [
        { label: 'Get Started', href: '/pages/contact-us.html' },
        { label: 'Speak to a Risk Specialist', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
