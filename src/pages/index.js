'use strict';

const {
  homeHero,
  whyMt5,
  processSteps,
  benefits,
  includes,
  compareOptions,
  audience,
  homeFaq,
  emailCta,
} = require('../components');

module.exports = {
  title: 'MT5 White Label Solution for Forex Brokers',
  description:
    'Launch a fully branded MetaTrader 5 brokerage with a complete MT5 white label: Manager and Administrator access, liquidity, CRM, risk tools, payments and ongoing support.',
  sections: [
    homeHero({
      badge: { text: 'MT5 White Label', link: { label: 'Learn more', href: '/pages/mt5-white-label.html' } },
      title: 'MT5 White Label Solution for',
      accent: 'Forex Brokers',
      lead: 'Launch your own branded MetaTrader 5 brokerage on proven infrastructure. You set the trading conditions. We run the platform, servers and integrations.',
      buttons: [
        { label: 'Get Started', href: '/pages/contact-us.html' },
        { label: 'Learn More', href: '/pages/mt5-white-label.html' },
      ],
      highlights: ['Your Brand Everywhere', 'Manager and Administrator Access', 'Custom Trading Conditions'],
    }),
    whyMt5({
      eyebrow: 'Why MT5',
      title: 'Why MetaTrader 5',
      text: 'An MT5 white label gives you your own branded MetaTrader 5 environment, with the access to set trading conditions, account types and your risk model, without the cost of a full server licence.',
      button: { label: 'Learn More', href: '/pages/mt5-white-label.html' },
      cards: [
        {
          title: 'One Platform, Many Markets',
          text: 'MT5 handles forex, metals, indices, energies, stock CFDs, futures and crypto CFDs side by side. You can widen your product range without adding another platform.',
        },
        {
          title: 'Hedging and Netting Accounts',
          text: 'Offer hedging accounts for traditional forex traders and netting accounts for those who prefer exchange-style position handling.',
        },
        {
          title: 'Tools Traders Value',
          text: 'Twenty-one timeframes, more pending order types, depth of market, a built-in economic calendar and a faster multi-threaded strategy tester give active traders and algo developers more to work with.',
        },
        {
          title: 'Where the Industry Is Heading',
          text: 'MetaQuotes focuses its development and new licensing on MT5. Brokers building on it today avoid a costly migration later.',
        },
      ],
    }),
    processSteps({
      title: 'How We Get You Live',
      button: { label: 'Get Started', href: '/pages/contact-us.html' },
      steps: [
        {
          title: 'Discovery',
          text: 'We review your business model, target markets, licence status, products and budget.',
        },
        {
          title: 'Configuration',
          text: 'We brand your MT5 environment and set up groups, symbols, account types, trading sessions and margin rules.',
        },
        {
          title: 'Integration',
          text: 'We connect liquidity, bridge, risk tools, CRM, client area, payments and plugins.',
        },
        {
          title: 'Testing',
          text: 'Every client journey is tested end to end, from registration and KYC to funding, trading and withdrawals, along with execution under heavy load.',
        },
        {
          title: 'Launch and Support',
          text: 'You go live with technical support, monitoring, platform updates and help adding new features as you grow.',
        },
      ],
    }),
    benefits({
      title: 'Why Brokers Choose Us',
      button: { label: 'Get Started', href: '/pages/contact-us.html' },
      cards: [
        {
          title: 'Complete Stack, One Partner',
          text: 'Platform, liquidity, risk, CRM, payments, plugins and licensing support are delivered and supported by one team.',
        },
        {
          title: 'Industry Experience',
          text: 'We work with brokers and prop firms across offshore, regional and tier-one jurisdictions and understand how they operate day to day.',
        },
        { title: 'Transparent Costs', text: "You know what's included and what it costs before setup begins." },
        {
          title: 'Built to Scale',
          text: 'Add account types, products, markets and features as your brokerage grows, without rebuilding your setup.',
        },
      ],
    }),
    includes({
      title: 'What Your White Label Includes',
      button: { label: 'Contact Us', href: '/pages/contact-us.html' },
      icons: [
        ['risk-management'],
        ['branding', 'liquidity-bridge'],
        ['admin-access', 'admin-access', 'payments'],
        ['payments', 'plugins'],
        ['trading-conditions', 'mobile-app', 'liquidity-bridge'],
        ['branding', 'crm'],
        ['trading-charts'],
      ],
      cards: [
        {
          title: 'Your Brand Everywhere',
          text: 'Your name and logo across the MT5 desktop terminal, mobile apps and web trader, along with your own server name and branded installation files.',
        },
        {
          title: 'Manager and Administrator Access',
          text: 'Manager access covers daily operations such as accounts, balances, leverage and reporting. Administrator access lets you configure groups, symbols, sessions, margin settings and execution rules within your agreement.',
        },
        {
          title: 'Custom Trading Conditions',
          text: 'Build the account types your clients want, such as standard, raw spread, ECN, cent, swap-free and professional, each with its own spreads, commissions, leverage and minimum deposit.',
        },
        {
          title: 'Liquidity and Bridge',
          text: 'Aggregated pricing from tier-one banks and prime-of-prime providers through a reliable bridge, with markups and routing rules under your control.',
        },
        {
          title: 'Risk Management',
          text: 'A-book, B-book or hybrid execution with real-time exposure monitoring, client profiling, automated routing and hedging.',
        },
        {
          title: 'Broker CRM and Client Area',
          text: 'Client registration, KYC, deposits, withdrawals, IB and affiliate programmes, marketing automation and reporting, all linked to your MT5 accounts.',
        },
        {
          title: 'Payment Integrations',
          text: 'Cards, bank transfers, e-wallets, local payment methods and crypto, with deposits credited straight to trading accounts.',
        },
        {
          title: 'Plugins and Extensions',
          text: 'Copy trading, PAMM and MAM, dynamic leverage, swap-free controls, negative balance protection, prop firm rule engines and custom reporting.',
        },
      ],
    }),
    compareOptions({
      title: 'White Label, Grey Label or Full Licence',
      text: 'For most brokers planning to grow beyond a small client base, the white label offers the best mix of control, speed and cost.',
      options: [
        {
          title: 'Grey Label',
          text: 'A shared setup with branded access and manager rights.',
          points: ['Lowest cost', 'Fastest start', 'Limited control over settings and features'],
          href: '/pages/mt5-grey-label.html',
        },
        {
          title: 'White Label',
          text: 'A dedicated branded environment with Manager and Administrator access.',
          points: ['Your own trading conditions', 'Wide plugin support', 'The balance most growing brokers look for'],
          href: '/pages/mt5-white-label.html',
          recommended: true,
        },
        {
          title: 'Full Server Licence',
          text: 'Your own MT5 server and direct relationship with MetaQuotes.',
          points: ['Complete control', 'A large upfront investment', 'An in-house infrastructure team'],
          href: '/pages/full-license-acquisition.html',
        },
      ],
    }),
    audience({
      title: "Who It's For",
      button: { label: 'Contact Us', href: '/pages/contact-us.html' },
      items: [
        'New brokers launching with a clear business plan',
        'Brokers moving up from a grey label',
        'Established brokers adding MT5 next to an existing platform',
        'Prop trading firms needing branded MT5 accounts and rule automation',
        'Regional brokers entering new markets',
        'Fintech companies adding trading to their offering',
      ],
    }),
    homeFaq({
      button: { label: 'Contact Us', href: '/pages/contact-us.html' },
      items: [
        {
          question: 'What is an MT5 white label?',
          answer:
            "It's a dedicated, branded MetaTrader 5 environment provided by a licence holder, giving your brokerage its own server name, trading conditions and Manager and Administrator access.",
        },
        {
          question: 'How long does it take to launch?',
          answer:
            'Most MT5 white label setups go live within a few weeks, depending on branding, integrations and payment setup.',
        },
        {
          question: 'Do I need a regulatory licence?',
          answer:
            'In most cases, yes. You need a suitable licence or legal structure for your target markets, and we can help with that.',
        },
        {
          question: 'Can I run A-book and B-book on an MT5 white label?',
          answer: 'Yes. You can run A-book, B-book or hybrid models depending on your licence and risk appetite.',
        },
        {
          question: 'Can I move from a grey label to a white label?',
          answer: 'Yes. We can move your clients and setup to a dedicated white label with minimal disruption.',
        },
      ],
    }),
    emailCta({
      title: 'Licensing Support Alongside the Technology',
      text: 'A white label is a technology solution, not a regulatory licence. Most brokers also need a suitable licence or legal structure for the markets they serve. We can guide you through jurisdiction choice and the application process, so your platform and your licence are ready at the same time.',
      eyebrow: 'Licensing',
    }),
  ],
};
