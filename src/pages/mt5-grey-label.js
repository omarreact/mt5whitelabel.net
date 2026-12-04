'use strict';

const { pageHero, proseSplit, mediaSplit, cardGrid, tableSection, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'MT5 Grey Label for Forex Brokers | mt5whitelabel.net',
  description: 'More control than a white label, much less cost than a full licence. Run your MT5 brokerage your way.',
  shareTitle: 'MT5 Grey Label Solutions for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'MT5 Grey Label',
      muted: 'for Forex Brokers',
      title: 'MT5 Grey Label Solutions',
      lead: 'More control than a white label, much less cost than a full licence. Run your MT5 brokerage your way.',
      buttons: [
        { label: 'Get a Quote', href: '/pages/contact-us.html' },
        { label: 'Schedule a Call', href: '/pages/contact-us.html' },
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
      title: 'The Middle Ground Smart Brokers Are Choosing',
      text: `<p>A white label is a quick way to launch, but after a while some brokers find it limiting. You're sharing settings, waiting on the provider for changes, and working within someone else's limits. A full MT5 licence solves that, but the price and approval process put it out of reach for most growing brokerages.</p>
<p>An <strong>MT5 grey label</strong> sits between the two. You get far more control over your server environment, risk settings, plugins and liquidity, while the main licence stays with the provider. It's the setup many brokers move to once they're serious about scaling but aren't ready to take on a full licence.</p>`,
    }),
    mediaSplit({
      title: 'What Makes Grey Label Different',
      intro: '<p>With a grey label, the server feels much more like your own. In practice, that means:</p>',
      items: [
        "Your own dedicated trade server, not a shared group on someone else's",
        'Extended Manager and Administrator rights to configure almost everything',
        'Freedom to choose and connect your own liquidity providers',
        'The option to install third-party plugins and bridges you prefer',
        'Your own data feeds, symbol settings and execution rules',
      ],
      after: "<p>You make the decisions, and you don't need to file a support ticket for every small change.</p>",
    }),
    cardGrid({
      title: "What's Included in Our Grey Label Package",
      cols: 4,
      cards: [
        {
          shape: 21,
          title: 'Dedicated MT5 Trade Server',
          text: 'Your own server, hosted in tier-1 data centres such as LD4, NY4 or TY3, with redundancy built in.',
        },
        {
          shape: 22,
          title: 'Extended Admin Access',
          text: 'Set up symbols, sessions, margin rules, swaps, account groups and routing logic yourself.',
        },
        { shape: 23, title: 'Full Branding', text: 'Your name and logo on MT5 desktop, WebTrader and mobile apps.' },
        {
          shape: 24,
          title: 'Liquidity of Your Choice',
          text: 'Connect to the LPs you already trust, or pick from our network. Multi-LP aggregation is available too.',
        },
        {
          shape: 25,
          title: 'Advanced Risk Management',
          text: 'A-book, B-book and hybrid routing, exposure dashboards, and rules you can adjust whenever the market changes.',
        },
        {
          shape: 26,
          title: 'Plugin Freedom',
          text: 'Copy trading, PAMM, MAM, bonus management, IB tools and custom risk plugins. You choose what goes on your server.',
        },
        {
          shape: 27,
          title: 'CRM and Payment Integrations',
          text: "Trader's room, KYC, IB commissions and payment gateways connected straight to your MT5 setup.",
        },
        {
          shape: 28,
          title: 'Dedicated Technical Support',
          text: 'A team that understands grey label infrastructure and responds quickly when it matters.',
        },
      ],
    }),
    tableSection({
      title: 'White Label vs Grey Label vs Full Licence',
      table: {
        columns: ['White Label', 'Grey Label', 'Full Licence'],
        rows: [
          ['Server', 'Shared', 'Dedicated', 'Fully owned'],
          ['Admin control', 'Limited', 'Extensive', 'Complete'],
          ['Liquidity choice', "Provider's options", 'Your choice', 'Your choice'],
          ['Third-party plugins', 'Restricted', 'Allowed', 'Allowed'],
          ['Upfront cost', 'Low', 'Moderate', 'Very high'],
          ['Tech team needed', 'No', 'Minimal', 'Yes'],
          ['Best for', 'Startups', 'Growing brokers', 'Large brokers'],
        ],
      },
      outro: `<p>If a white label is starting to feel too tight but a full licence still feels too big, grey label is usually the right next step.</p>`,
    }),
    cardSteps({
      title: 'How We Set It Up',
      badge: '<strong>Typical timeline: 3 to 5 weeks.</strong>',
      cards: [
        {
          title: 'Requirements Review',
          text: 'We go through your current setup, trading volumes, liquidity needs and plans for growth.',
        },
        {
          title: 'Server Deployment',
          text: 'Your dedicated MT5 server is provisioned in the data centre that best suits your clients.',
        },
        {
          title: 'Configuration',
          text: 'Symbols, groups, routing, margin and risk rules are set up the way you want them.',
        },
        {
          title: 'Integrations',
          text: 'Liquidity bridges, plugins, CRM and payment gateways get connected and tested.',
        },
        {
          title: 'Migration or Launch',
          text: "If you're moving from a white label, we transfer your clients with minimal disruption. If you're starting fresh, you go live.",
        },
      ],
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/stock-chart-laptop.webp',
        alt: 'Laptop showing a stock market chart',
        width: 960,
        height: 633,
      },
      title: 'Who Grey Label Is For',
      items: [
        '<strong>White label brokers</strong> who have outgrown shared limits and want more freedom',
        '<strong>Brokers with their own LP relationships</strong> who want direct control over pricing',
        '<strong>Prop firms</strong> that need custom rules, evaluations and risk plugins',
        '<strong>Hybrid model brokers</strong> who need fine control over A-book and B-book routing',
        `<strong>Brokers planning a full licence</strong> who want to build experience on a dedicated setup first`,
      ],
    }),
    proseSplit({
      title: 'Why Brokers Choose Us',
      text: `<p>We've helped brokers at every stage, from first launch to multi-server operations. We'll tell you plainly whether grey label makes sense for your volumes right now, and if it doesn't yet, we'll say so. When it does, you get a stable server, clear pricing and support that knows MT5 in depth.</p>`,
    }),
    faq({
      items: [
        {
          question: 'What is an MT5 grey label?',
          answer:
            "It's a setup where you get a dedicated MT5 server with extended admin rights, while the main MetaQuotes licence stays with the provider. You get much more control than a white label at a much lower cost than a full licence.",
        },
        {
          question: 'How is it different from a white label?',
          answer:
            'A white label usually runs on a shared server with limited admin access. A grey label gives you your own server, your choice of liquidity and plugins, and wider control over configuration.',
        },
        {
          question: 'How much does an MT5 grey label cost?',
          answer:
            'It costs more than a white label and far less than a full licence. Pricing depends on hosting, plugins and liquidity setup. Contact us for a tailored quote.',
        },
        {
          question: 'Can I switch from white label to grey label?',
          answer:
            'Yes. We handle the migration, including client accounts and history, so your traders barely notice the change.',
        },
        {
          question: 'Can I use my own liquidity provider?',
          answer: "Yes. That's one of the main reasons brokers choose grey label. You can connect one or several LPs.",
        },
        {
          question: 'Do I need a regulatory licence?',
          answer:
            'In most jurisdictions, yes. The requirements depend on where you operate and where your clients are. We can point you to the right options.',
        },
      ],
    }),
    cta({
      title: 'Take Full Control of Your MT5 Brokerage',
      text: `<p>Stop working within someone else's limits. Talk to us about moving to an MT5 grey label setup built around how you want to run your business.</p>`,
      buttons: [
        { label: 'Get Started', href: '/pages/contact-us.html' },
        { label: 'Speak to an Expert', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
