'use strict';

const { pageHero, proseSplit, cardGrid, mediaSplit, cardSteps, faq, cta, comparisonTable } = require('../components');

module.exports = {
  title: 'PAMM and MAM Solutions for Forex Brokers | mt5whitelabel.net',
  description:
    'Let skilled traders manage money for many investors at once, while you bring in more deposits, more volume and longer-staying clients.',
  shareTitle: 'PAMM and MAM Solutions for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'PAMM & MAM',
      muted: 'for Forex Brokers',
      title: 'PAMM and MAM Solutions',
      lead: 'Let skilled traders manage money for many investors at once, while you bring in more deposits, more volume and longer-staying clients.',
      buttons: [
        { label: 'See a Demo', href: '/pages/contact-us.html' },
        { label: 'Get Pricing', href: '/pages/contact-us.html' },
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
      title: 'Turn Your Best Traders Into a Growth Engine',
      text: `<p>Every brokerage has them: a few traders who consistently do well. At the same time, plenty of your clients want exposure to the market but don't have the time or confidence to trade on their own.</p>
<p>A <strong>PAMM and MAM</strong> solution brings those two groups together. Money managers trade one master account, and the results are allocated automatically across all their investors' accounts. Investors get access to experienced traders, managers earn fees, and you earn on all the extra trading volume.</p>`,
    }),
    cardGrid({
      title: "PAMM vs MAM: What's the Difference?",
      intro: `<p>Both systems let one trader manage multiple client accounts, but they work in slightly different ways.</p>`,
      cols: 2,
      cards: [
        {
          shape: 9,
          title: 'PAMM (Percentage Allocation Management Module)',
          text: "Investors put their money into a pooled structure. Profits and losses are shared in proportion to each investor's share of the total. It's simple, hands-off and well suited to retail investors who just want to pick a manager and leave it.",
        },
        {
          shape: 10,
          title: 'MAM (Multi-Account Manager)',
          text: 'Each investor keeps a separate trading account. The manager places trades from a master account, and the system copies them across based on allocation rules. Investors can often set their own risk levels, and managers get more flexibility in how trades are split.',
        },
      ],
      outro: [
        comparisonTable({
          columns: ['PAMM', 'MAM'],
          rows: [
            ['Investor accounts', 'Pooled', 'Individual'],
            ['Allocation', 'By share of total equity', 'Lot, percentage, equity or custom'],
            ['Investor control', 'Limited', 'Higher'],
            ['Best for', 'Passive retail investors', 'Professional managers and larger investors'],
          ],
        }),
        '<p>Many brokers offer both, so they can serve every type of manager and investor.</p>',
      ],
    }),
    cardGrid({
      title: 'Key Features',
      cols: 4,
      cards: [
        {
          shape: 11,
          title: 'Flexible Allocation Methods',
          text: 'Allocate trades by equity, balance, lot size or percentage. Managers can choose the method that suits their strategy.',
        },
        {
          shape: 12,
          title: 'Fee Management',
          text: 'Set up performance fees, management fees, entry fees and IB commissions, all calculated and paid out automatically.',
        },
        {
          shape: 13,
          title: 'High-Water Mark Support',
          text: 'Performance fees are only charged on new profits, which protects investors and builds trust in your managers.',
        },
        {
          shape: 14,
          title: 'Investor Portal',
          text: 'Investors can browse managers, view performance history and risk stats, invest, withdraw and track their returns in real time.',
        },
        {
          shape: 15,
          title: 'Manager Portal',
          text: 'Managers can see all linked accounts, monitor allocations, review earnings and manage their investor base from one dashboard.',
        },
        {
          shape: 16,
          title: 'Risk Controls',
          text: 'Stop-out levels, drawdown limits, maximum lot sizes and other safeguards to protect both investors and your brokerage.',
        },
        {
          shape: 17,
          title: 'Real-Time Trade Copying',
          text: 'Trades are allocated instantly across all linked accounts, keeping execution consistent for every investor.',
        },
        {
          shape: 18,
          title: 'Full Broker Oversight',
          text: 'Admin tools let your team approve managers, set rules, monitor activity and step in when needed.',
        },
      ],
    }),
    mediaSplit({
      title: 'Benefits for Your Brokerage',
      items: [
        "<strong>More deposits.</strong> Investors who don't trade themselves still fund accounts.",
        "<strong>Higher trading volume.</strong> One manager's trades multiply across many accounts.",
        '<strong>Better retention.</strong> Investors tied to a manager they trust tend to stay longer.',
        `<strong>Attract professional traders.</strong> Skilled managers look for brokers where they can grow their business.`,
        '<strong>New revenue streams.</strong> Earn from spreads, commissions and a share of fees.',
      ],
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/office-desk-computer.webp',
        alt: 'Person working at a desktop computer',
        width: 1500,
        height: 1000,
      },
      title: 'Integrations',
      intro: '<p>Our PAMM and MAM modules connect with:</p>',
      items: [
        'MT4 and MT5 servers',
        "Your forex CRM and trader's room",
        'IB and affiliate systems',
        'Payment gateways for investor deposits and withdrawals',
        'Your branded web and mobile platforms',
      ],
      after: '<p>Everything stays in sync, so investor balances, fees and trades are always accurate.</p>',
    }),
    cardSteps({
      title: 'How We Set It Up',
      badge: '<strong>Typical timeline: 2 to 4 weeks.</strong>',
      cards: [
        {
          title: 'Requirements',
          text: 'We confirm whether you need PAMM, MAM or both, along with your fee structures and rules.',
        },
        {
          title: 'Configuration',
          text: 'Allocation methods, fee types, risk limits and approval workflows are set up to your specifications.',
        },
        { title: 'Branding', text: 'Investor and manager portals are styled with your logo, colours and domain.' },
        {
          title: 'Integration and Testing',
          text: 'We connect the module to your trading servers and CRM, then test allocations, fees and payouts.',
        },
        {
          title: 'Launch',
          text: 'You go live and start onboarding managers, with our team supporting you along the way.',
        },
      ],
    }),
    proseSplit({
      title: "Who It's For",
      text: `<ul><li><strong>Brokers</strong> looking to grow deposits and trading volume</li><li><strong>Fund and asset managers</strong> who want a transparent way to manage client money</li><li><strong>Brokers with strong trader communities</strong> who want to turn top performers into managers</li><li><strong>IB networks</strong> offering managed account services to their clients</li><li><strong>Brokers in regions</strong> where investors prefer managed accounts over self-trading</li></ul>`,
      tinted: true,
    }),
    faq({
      items: [
        {
          question: 'What is PAMM and MAM?',
          answer: `<strong>PAMM and MAM</strong> are systems that let one money manager trade on behalf of many investors. PAMM pools funds and shares results by percentage, while MAM keeps separate accounts and allocates trades based on set rules.`,
        },
        { question: 'Does it work with MT4 and MT5?', answer: 'Yes. Both modules support MT4 and MT5.' },
        {
          question: 'How are manager fees paid?',
          answer:
            'Fees are calculated automatically based on the rules you set and paid to managers on a schedule, such as weekly or monthly.',
        },
        {
          question: 'Can investors withdraw anytime?',
          answer:
            'That depends on the rules you and the manager set. Many brokers allow withdrawals at the end of each trading period.',
        },
        {
          question: 'Do I need special regulation to offer this?',
          answer:
            'In some jurisdictions, managed account services require additional permissions. Check with your compliance advisor before launching.',
        },
        {
          question: 'How much does it cost?',
          answer:
            'Pricing depends on the module, the number of accounts and the customisation you need. Contact us for a quote.',
        },
      ],
    }),
    cta({
      title: 'Grow Your Brokerage Through Managed Accounts',
      text: `<p>Bring your best traders and your most passive investors together, and let the volume follow. Talk to us about adding PAMM and MAM to your brokerage.</p>`,
      buttons: [
        { label: 'Book a Demo', href: '/pages/contact-us.html' },
        { label: 'Contact Us', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
