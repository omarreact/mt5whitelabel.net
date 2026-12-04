'use strict';

const { pageHero, proseSplit, mediaSplit, cardGrid, tableSection, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'MT4 Grey Label for Forex Brokers | mt5whitelabel.net',
  description:
    'Run MetaTrader 4 on your own dedicated server, with your own liquidity and your own rules, without buying a full licence.',
  shareTitle: 'MT4 Grey Label Solutions for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'MT4 Grey Label',
      muted: 'for Forex Brokers',
      title: 'MT4 Grey Label Solutions',
      lead: 'Run MetaTrader 4 on your own dedicated server, with your own liquidity and your own rules, without buying a full licence.',
      buttons: [
        { label: 'Request Pricing', href: '/pages/contact-us.html' },
        { label: 'Talk to Our Team', href: '/pages/contact-us.html' },
      ],
      photos: [
        {
          src: '/images/banners/team-meeting.webp',
          alt: 'Business team meeting around a table',
          width: 960,
          height: 633,
        },
        { src: '/images/banners/abstract-teal-waves.webp', alt: '', width: 1000, height: 1000 },
      ],
    }),
    proseSplit({
      title: "When a White Label Isn't Enough Anymore",
      text: `<p>Most brokers start on a white label, and that's a smart move. But once you're handling real volume, the limits start to show. You can't connect the liquidity provider you want. You can't install the plugin your dealing desk keeps asking for. And every configuration change means sending an email and waiting.</p>
<p>An <strong>MT4 grey label</strong> removes most of those limits. You get a dedicated MT4 server with wide admin rights, so you set up pricing, routing and risk the way your business needs. The main MetaQuotes licence stays with us, which keeps your costs far below what a full licence would cost.</p>
<p>And because MetaQuotes no longer issues new MT4 licences, a grey label is one of the few ways left to run MT4 with this much control.</p>`,
    }),
    mediaSplit({
      title: 'What You Control With a Grey Label',
      items: [
        '<strong>Your server.</strong> A dedicated MT4 trade server, not one shared with other brokers.',
        `<strong>Your liquidity.</strong> Connect your own LPs, or several of them, through the bridge of your choice.`,
        `<strong>Your plugins.</strong> Add risk tools, bonus modules, copy trading or anything else your operation needs.`,
        `<strong>Your trading conditions.</strong> Spreads, markups, swaps, margin levels and leverage, all set by you.`,
        `<strong>Your routing.</strong> Decide which clients go A-book, which stay B-book, and when that changes.`,
      ],
    }),
    cardGrid({
      title: 'Features of Our MT4 Grey Label',
      cols: 4,
      cards: [
        {
          shape: 20,
          title: 'Dedicated Trade Server',
          text: "Hosted in leading financial data centres, with backups and failover so your clients aren't left stuck mid-trade.",
        },
        {
          shape: 21,
          title: 'Extended Manager and Admin Rights',
          text: 'Wide access to symbols, groups, sessions, commissions and execution settings, without needing approval from anyone else.',
        },
        {
          shape: 22,
          title: 'Branded MT4 Platforms',
          text: 'Desktop, WebTrader and mobile apps under your company name.',
        },
        {
          shape: 23,
          title: 'Bridge and Liquidity Integration',
          text: "Plug in the LPs you already work with, or let us introduce you to reliable ones. Price aggregation is available if you're using several providers.",
        },
        {
          shape: 24,
          title: 'Dealing Desk and Risk Tools',
          text: 'Real-time exposure tracking, client profiling and hybrid book management to protect your margins.',
        },
        {
          shape: 25,
          title: 'Full EA Support',
          text: 'MQL4 Expert Advisors, indicators and scripts run without issue, which keeps algo traders happy.',
        },
        {
          shape: 26,
          title: 'Back-Office Integrations',
          text: "CRM, trader's room, KYC, IB commission tracking and payment gateways, all synced with your MT4 server.",
        },
        {
          shape: 27,
          title: 'Hands-On Support',
          text: 'Engineers who work with MT4 grey label setups every day and respond fast when something comes up.',
        },
      ],
    }),
    tableSection({
      title: 'Grey Label vs White Label on MT4',
      table: {
        columns: ['MT4 White Label', 'MT4 Grey Label'],
        rows: [
          ['Server', 'Shared', 'Dedicated'],
          ['Admin rights', 'Basic', 'Extended'],
          ['Liquidity provider', "Provider's choice", 'Your choice'],
          ['Third-party plugins', 'Usually not allowed', 'Allowed'],
          ['Control over routing', 'Limited', 'Full'],
          ['Cost', 'Lower', 'Moderate'],
          ['Ideal for', 'New brokers', 'Growing brokers with steady volume'],
        ],
      },
      outro: `<p>A grey label costs more each month than a white label. For brokers with consistent trading volume, the extra control usually pays for itself through better pricing and tighter risk management.</p>`,
    }),
    cardSteps({
      title: 'Our Setup Process',
      badge: '<strong>Expected timeline: 3 to 5 weeks.</strong>',
      cards: [
        {
          title: 'Assessment',
          text: 'We look at your current volumes, liquidity setup, client base and growth plans to make sure grey label is the right fit.',
        },
        {
          title: 'Server Provisioning',
          text: 'Your dedicated MT4 server is set up in the data centre closest to your liquidity and clients.',
        },
        {
          title: 'Platform Configuration',
          text: 'We configure symbols, groups, trading conditions and routing rules with your team.',
        },
        {
          title: 'Integration and Testing',
          text: 'Bridges, plugins, CRM and payments get connected, then everything is tested under live-like conditions.',
        },
        {
          title: 'Go Live or Migrate',
          text: 'New brokers launch directly. Existing white label brokers are moved across with their client accounts and trade history intact.',
        },
      ],
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/trading-screens-art.webp',
        alt: 'Illustration of trading charts on dark screens',
        width: 1000,
        height: 1000,
      },
      title: 'Is MT4 Grey Label Right for You?',
      intro: "<p>It's usually a good fit if you:</p>",
      items: [
        'Already run a white label and keep running into its limits',
        'Have your own liquidity relationships and want better pricing control',
        'Serve a large number of EA and algo traders',
        'Run a hybrid book and need detailed control over routing',
        'Want a stepping stone before investing in your own full infrastructure',
      ],
      after: `<p>If you're just starting out with no clients yet, a white label may suit you better for now. We'll tell you honestly.</p>`,
    }),
    faq({
      items: [
        {
          question: 'What is an MT4 grey label?',
          answer:
            "It's a dedicated MT4 server setup with extended admin rights, running under a provider's main licence. You get much of the control of a full licence at a fraction of the cost.",
        },
        {
          question: 'Can I get MT4 if MetaQuotes stopped selling licences?',
          answer:
            "Yes. Grey label and white label access through existing licence holders is still available, and that's how we provide it.",
        },
        {
          question: 'Can I connect my own liquidity provider?',
          answer: 'Yes. You can connect one or several LPs through the bridge of your choice.',
        },
        {
          question: 'How much does it cost?',
          answer:
            'It falls between white label and full licence pricing. The final cost depends on hosting, bridge setup and plugins. Get in touch for a detailed quote.',
        },
        {
          question: 'Can I move from an MT4 white label to grey label?',
          answer: 'Yes. We handle the migration, including client accounts, balances and trade history.',
        },
        {
          question: 'Can I run MT5 alongside my MT4 grey label?',
          answer: 'Yes. Many brokers run both, sharing one CRM, so clients can pick the platform they prefer.',
        },
      ],
    }),
    cta({
      title: 'Get More Control Over Your MT4 Brokerage',
      text: `<p>If your white label is holding you back, it's time to step up. Speak with our team about an MT4 grey label setup that fits your volumes, your liquidity and your plans for growth.</p>`,
      buttons: [
        { label: 'Get Started', href: '/pages/contact-us.html' },
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
