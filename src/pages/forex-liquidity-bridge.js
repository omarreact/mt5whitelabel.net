'use strict';

const { pageHero, proseSplit, photoCards, cardGrid, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Forex Liquidity and Bridge Solutions | mt5whitelabel.net',
  description: 'Deep, reliable liquidity and a fast bridge that connects it straight to your MT4 or MT5 server.',
  shareTitle: 'Forex Liquidity and Bridge Solutions',
  sections: [
    pageHero({
      eyebrow: 'Forex Liquidity & Bridge',
      title: 'Forex Liquidity and Bridge Solutions',
      lead: 'Deep, reliable liquidity and a fast bridge that connects it straight to your MT4 or MT5 server.',
      buttons: [
        { label: 'Get Connected', href: '/pages/contact-us.html' },
        { label: 'Request Pricing', href: '/pages/contact-us.html' },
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
      title: 'Good Pricing Starts With Good Liquidity',
      text: `<p>Your traders judge you on a few simple things: how tight your spreads are, how quickly orders fill, and whether they get slipped at the worst possible moment. All of that comes down to where your prices come from and how they reach your platform.</p>
<p>We give brokers access to deep <strong>forex liquidity</strong> from tier-1 and tier-2 providers, delivered through a low-latency bridge that sits between your trading server and the market. The result is competitive pricing, fast execution and fewer complaints landing in your support inbox.</p>`,
    }),
    proseSplit({
      title: 'What a Liquidity Bridge Actually Does',
      text: `<p>MT4 and MT5 can't connect to liquidity providers on their own. A bridge is the piece of software that links them. It takes client orders from your server, routes them to your LPs, and sends fills and prices back in milliseconds.</p>
<p>A good bridge also gives you control over how that happens. You can aggregate prices from several providers, apply markups, decide which orders go to market, and keep track of your exposure the whole time.</p>`,
    }),
    photoCards({
      title: 'Liquidity Access',
      cards: [
        {
          title: 'Multi-Asset Coverage',
          text: 'Forex majors, minors and exotics, plus metals, energies, indices, stock CFDs and crypto CFDs.',
          photo: {
            src: '/images/banners/mobile-trading-app.webp',
            alt: 'Smartphone showing a finance app',
            width: 641,
            height: 641,
          },
        },
        {
          title: 'Tier-1 and Tier-2 Providers',
          text: 'Access to banks, non-bank market makers and prime-of-prime providers, depending on your volumes and budget.',
          photo: {
            src: '/images/banners/city-skyline.webp',
            alt: 'City skyline with a business district',
            width: 666,
            height: 666,
          },
        },
        {
          title: 'Aggregated Pricing',
          text: 'Prices from several LPs combined into one best bid and offer, so your clients always see the sharpest quote available.',
          photo: {
            src: '/images/banners/office-desk-computer.webp',
            alt: 'Person working at a desktop computer',
            width: 1500,
            height: 1000,
          },
        },
        {
          title: 'Flexible Account Options',
          text: 'Low minimum deposits for new brokers and custom terms for higher-volume operations.',
          photo: {
            src: '/images/banners/team-meeting.webp',
            alt: 'Business team meeting around a table',
            width: 960,
            height: 633,
          },
        },
      ],
    }),
    cardGrid({
      title: 'Bridge Features',
      cards: [
        {
          shape: 11,
          title: 'Ultra-Low Latency Routing',
          text: 'Orders move between your server and LPs in milliseconds, hosted close to major liquidity hubs like LD4 and NY4.',
        },
        {
          shape: 12,
          title: 'Smart Order Routing',
          text: 'Send orders to the provider with the best price, the deepest book or the fastest fill, based on rules you set.',
        },
        {
          shape: 13,
          title: 'A-Book, B-Book and Hybrid Execution',
          text: 'Route by client group, account size, trading style or instrument. Change the rules whenever you need to.',
        },
        {
          shape: 14,
          title: 'Markup and Spread Control',
          text: 'Add markups for each symbol, group or LP to build your revenue into the price.',
        },
        {
          shape: 15,
          title: 'Real-Time Risk Monitoring',
          text: 'Live dashboards showing net exposure, open positions and profit and loss across all your books.',
        },
        {
          shape: 16,
          title: 'Failover Protection',
          text: 'If one LP goes down, orders move to a backup automatically, so trading keeps going.',
        },
        {
          shape: 17,
          title: 'Detailed Reporting',
          text: 'Execution quality, slippage, fill rates and LP performance, all tracked and ready to export.',
        },
      ],
    }),
    mediaSplit({
      title: 'Why It Matters for Your Brokerage',
      items: [
        '<strong>Tighter spreads</strong> attract more traders and keep the active ones trading',
        '<strong>Faster fills</strong> mean less slippage and fewer disputes',
        '<strong>Better risk control</strong> protects your margins on volatile days',
        '<strong>Redundancy</strong> keeps you running when one provider has a problem',
        '<strong>More revenue options</strong> through markups, commissions and hybrid models',
      ],
      after: `<p>Liquidity doesn't get much attention when it's working. Your clients will definitely notice when it isn't.</p>`,
    }),
    cardSteps({
      title: 'How We Get You Connected',
      badge: '<strong>Typical setup time: 1 to 2 weeks.</strong>',
      cards: [
        {
          title: 'Needs Assessment',
          text: 'We look at your client base, trading volumes, instruments and preferred execution model.',
        },
        {
          title: 'LP Selection',
          text: 'We recommend providers that fit your budget and volume, or connect the ones you already work with.',
        },
        {
          title: 'Bridge Setup',
          text: 'The bridge is installed, linked to your MT4 or MT5 server, and configured with your routing and markup rules.',
        },
        {
          title: 'Testing',
          text: 'We test price feeds, execution speed, failover and reporting before any real orders go through.',
        },
        {
          title: 'Go Live',
          text: 'You start trading with live liquidity, and our team keeps an eye on performance from day one.',
        },
      ],
    }),
    mediaSplit({
      photo: { src: '/images/banners/abstract-teal-waves.webp', alt: '', width: 1000, height: 1000 },
      title: "Who It's For",
      items: [
        '<strong>New brokers</strong> who need reliable liquidity without high minimums',
        `<strong>White label and grey label brokers</strong> who want better pricing than their current setup gives them`,
        '<strong>Hybrid model brokers</strong> who need precise routing between A-book and B-book',
        '<strong>Prop firms</strong> that need realistic pricing and execution for evaluations',
        '<strong>Established brokers</strong> adding LPs or replacing an underperforming bridge',
      ],
    }),
    faq({
      items: [
        {
          question: 'What is forex liquidity?',
          answer: `It's the pool of buy and sell prices that banks and market makers supply. Brokers connect to these providers so their clients can trade at real market prices with fast execution. Deeper <strong>forex liquidity</strong> usually means tighter spreads and less slippage.`,
        },
        {
          question: 'What is a liquidity bridge?',
          answer:
            "It's software that connects your MT4 or MT5 server to one or more liquidity providers. It routes orders, delivers prices and lets you control execution and risk.",
        },
        {
          question: 'Can I connect more than one LP?',
          answer:
            'Yes. Using several providers improves pricing through aggregation and protects you if one of them has a problem.',
        },
        {
          question: 'Does the bridge work with both MT4 and MT5?',
          answer: 'Yes. It supports both platforms, and can run them side by side.',
        },
        {
          question: 'What does it cost?',
          answer:
            'Costs depend on the LPs you choose, your volumes and the bridge features you need. Most setups include a setup fee plus a monthly or volume-based fee. Contact us for a quote.',
        },
        {
          question: 'Can I keep my current liquidity provider?',
          answer: 'Yes. We can connect your existing LP to our bridge and add more providers alongside it if you want.',
        },
      ],
    }),
    cta({
      title: 'Get Better Pricing for Your Traders',
      text: `<p>Better liquidity and a faster bridge show up quickly in your spreads, your fill rates and how long clients stay. Talk to us about a setup that fits your brokerage.</p>`,
      buttons: [
        { label: 'Get Started', href: '/pages/contact-us.html' },
        { label: 'Speak to a Specialist', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
