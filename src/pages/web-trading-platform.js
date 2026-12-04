'use strict';

const { pageHero, proseSplit, cardGrid, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Web Trading Platform for Forex Brokers | mt5whitelabel.net',
  description:
    'A fast, browser-based trading terminal under your brand. Nothing to download, nothing to install, and clients can trade from any device.',
  shareTitle: 'Web Trading Platform for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'Web Trading Platform',
      muted: 'for Forex Brokers',
      title: 'Web Trading Platform',
      lead: 'A fast, browser-based trading terminal under your brand. Nothing to download, nothing to install, and clients can trade from any device.',
      buttons: [
        { label: 'Try the Demo', href: '/pages/contact-us.html' },
        { label: 'Get Pricing', href: '/pages/contact-us.html' },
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
      title: 'Trading That Starts the Moment Clients Log In',
      text: `<p>Every extra step between sign-up and a first trade costs you clients. Asking someone to download desktop software, install it and work out the settings is one of the biggest of those steps. Some never get past it.</p>
<p>A <strong>web trading platform</strong> removes that step completely. Clients open your website, log in and start trading straight from the browser. It works on Windows, Mac, Linux, tablets and work laptops where installing software isn't allowed. Everything runs under your domain and your brand.</p>`,
    }),
    cardGrid({
      title: 'What Your Clients Get',
      cols: 4,
      cards: [
        {
          shape: 4,
          title: 'Clean, Modern Interface',
          text: 'A layout that feels familiar to experienced traders and still makes sense to someone placing their very first trade.',
        },
        {
          shape: 5,
          title: 'Professional Charting',
          text: 'Advanced charts with dozens of indicators, drawing tools, multiple chart layouts and timeframes from one minute to monthly.',
        },
        {
          shape: 6,
          title: 'Fast Order Execution',
          text: 'Market and pending orders, one-click trading, stop loss, take profit and trailing stops, all routed directly to your MT4 or MT5 server.',
        },
        {
          shape: 7,
          title: 'Real-Time Account Overview',
          text: 'Balance, equity, margin, free margin and open profit and loss, always visible and always up to date.',
        },
        {
          shape: 8,
          title: 'Market Watch and Watchlists',
          text: 'Live prices across every instrument you offer, with custom watchlists clients can save and organise.',
        },
        {
          shape: 9,
          title: 'Economic Calendar and News',
          text: "Upcoming events and market news inside the platform, so traders don't need to keep switching tabs.",
        },
        {
          shape: 10,
          title: 'Multi-Account Support',
          text: 'Clients can switch between live and demo accounts, or across MT4 and MT5 accounts, without logging out.',
        },
        {
          shape: 11,
          title: 'Integrated Funding',
          text: "Deposit and withdrawal buttons inside the terminal, linked to your trader's room and payment providers.",
        },
      ],
    }),
    mediaSplit({
      title: 'What You Get as a Broker',
      items: [
        `<strong>Full white labelling.</strong> Your logo, colours and domain, with no third-party names visible.`,
        `<strong>Lower onboarding drop-off.</strong> Clients go from registration to trading without a download.`,
        `<strong>One platform for every device.</strong> Desktop browsers, tablets and mobile browsers are all covered.`,
        `<strong>Easy updates.</strong> New features reach every client instantly, with nothing for them to reinstall.`,
        `<strong>Marketing control.</strong> Add banners, promotions and announcements directly inside the terminal.`,
        '<strong>Better tracking.</strong> See how clients use the platform and where they drop off.',
      ],
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/trading-screens-art.webp',
        alt: 'Illustration of trading charts on dark screens',
        width: 1000,
        height: 1000,
      },
      title: 'Built on Your Existing Infrastructure',
      intro: '<p>The web platform plugs into the setup you already run:</p>',
      items: [
        'MT4 and MT5 servers',
        "Your forex CRM and trader's room",
        'Liquidity bridge and pricing feeds',
        'Payment service providers',
        'Copy trading and PAMM modules',
        'Single sign-on, so clients log in once and access everything',
      ],
      after: '<p>Trades, balances and account changes sync across web, desktop and mobile in real time.</p>',
    }),
    proseSplit({
      title: 'Security You Can Rely On',
      text: `<ul><li>Encrypted connections from browser to server</li><li>Two-factor authentication for client logins</li><li>Automatic session timeouts and device tracking</li><li>Hosting on secure, monitored infrastructure</li></ul>
<p>Your clients' accounts stay protected, and so does your reputation.</p>`,
      tinted: true,
    }),
    cardSteps({
      title: 'How We Set It Up',
      badge: '<strong>Typical timeline: 2 to 4 weeks.</strong>',
      cards: [
        {
          title: 'Requirements',
          text: 'We agree on features, branding, languages and the servers you want to connect.',
        },
        {
          title: 'Branding and Customisation',
          text: 'Your logo, colours and layout preferences are applied, and you review everything before it goes live.',
        },
        { title: 'Integration', text: 'We link the platform to your MT4 or MT5 server, CRM and payment providers.' },
        {
          title: 'Testing',
          text: "We check performance across browsers and devices, run live trading tests and fix anything that's off.",
        },
        {
          title: 'Launch',
          text: 'The platform goes live on your domain, and our team stays on hand for support and updates.',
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
      title: "Who It's For",
      items: [
        '<strong>New brokers</strong> who want clients trading as quickly as possible after sign-up',
        `<strong>White label and grey label brokers</strong> looking for a more modern front end than standard terminals`,
        `<strong>Brokers targeting corporate or institutional clients</strong> who can't install software on work machines`,
        '<strong>Prop firms</strong> that need an easy, browser-based terminal for traders taking evaluations',
        '<strong>Brokers running promotions</strong> who want marketing tools built into the trading screen',
      ],
    }),
    faq({
      items: [
        {
          question: 'What is a web trading platform?',
          answer:
            "It's a trading terminal that runs entirely in a web browser. Clients log in and trade without downloading or installing any software.",
        },
        {
          question: 'Does it work with MT4 and MT5?',
          answer: 'Yes. The platform connects to MT4, MT5 or both, and clients can switch between their accounts.',
        },
        {
          question: 'Can it run on my own domain?',
          answer: "Yes. It's hosted on your domain with your branding, so clients only ever see your name.",
        },
        {
          question: 'Does it work on mobile browsers?',
          answer:
            'Yes. The layout adjusts to tablets and phones. For the best mobile experience, many brokers pair it with a branded mobile app.',
        },
        {
          question: 'How much does it cost?',
          answer:
            "Pricing depends on the features, integrations and customisation you need. There's usually a setup fee plus a monthly licence. Contact us for a detailed quote.",
        },
        {
          question: 'Can I add my own features later?',
          answer:
            'Yes. New tools, languages and modules can be added at any point after launch, and every client gets them instantly.',
        },
      ],
    }),
    cta({
      title: 'Make Trading Easier From the First Click',
      text: `<p>Fewer steps mean more funded accounts and more active traders. Give your clients a <strong>web trading platform</strong> that runs on your brand and works anywhere they do.</p>`,
      buttons: [
        { label: 'Get Started', href: '/pages/contact-us.html' },
        { label: 'Book a Walkthrough', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
