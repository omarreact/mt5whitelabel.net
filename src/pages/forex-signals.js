'use strict';

const { pageHero, proseSplit, cardSteps, mediaSplit, faq, cta } = require('../components');

module.exports = {
  title: 'Forex Signals Solution for Brokers | mt5whitelabel.net',
  description:
    'Give your clients trade ideas, market analysis and alerts inside your platform, so they stay engaged, informed and active.',
  shareTitle: 'Forex Signals Solution for Brokers',
  sections: [
    pageHero({
      eyebrow: 'Forex Signals',
      muted: 'for Brokers',
      title: 'Forex Signals Solution',
      lead: 'Give your clients trade ideas, market analysis and alerts inside your platform, so they stay engaged, informed and active.',
      buttons: [
        { label: 'See Sample Signals', href: '/pages/contact-us.html' },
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
      title: 'Help Clients Know What to Trade Next',
      text: `<p>A lot of new traders deposit, open a few positions and then stall. They're not sure what to trade, when to enter or where to place a stop. Without guidance, many go quiet and eventually leave.</p>
<p>Offering <strong>forex signals</strong> gives those clients a reason to come back. Trade ideas, technical setups and market alerts arrive directly on their platform, phone or inbox. Clients still make their own decisions, but they have something to work with, and that keeps accounts active.</p>`,
    }),
    cardSteps({
      title: "What's Included",
      eyebrow: 'Highlights',
      cards: [
        {
          shape: 8,
          title: 'Trade Ideas',
          text: 'Clear setups with entry levels, stop loss and take profit targets across forex pairs, metals, indices and commodities.',
        },
        {
          shape: 9,
          title: 'Technical Analysis',
          text: 'Key support and resistance levels, trend direction and chart patterns, explained in plain language.',
        },
        {
          shape: 10,
          title: 'Market Commentary',
          text: 'Short daily and weekly outlooks covering the main drivers behind price moves, from central bank decisions to economic data.',
        },
        {
          shape: 11,
          title: 'Economic Event Alerts',
          text: "Notifications ahead of high-impact releases, so clients aren't caught off guard by sudden volatility.",
        },
        {
          shape: 12,
          title: 'Pattern and Indicator Alerts',
          text: 'Automated alerts when price reaches important levels or common technical patterns form.',
        },
        {
          shape: 13,
          title: 'Performance Tracking',
          text: 'Transparent records of past signals, so clients can see how ideas have played out over time.',
        },
      ],
    }),
    cardSteps({
      title: 'Signal Sources',
      eyebrow: 'Highlights',
      cards: [
        {
          shape: 14,
          title: 'Analyst-Led Signals',
          text: 'Trade ideas written by experienced market analysts, with the reasoning behind each setup.',
        },
        {
          shape: 15,
          title: 'Algorithmic Signals',
          text: 'Rule-based signals generated from technical models, running around the clock across many instruments.',
        },
        {
          shape: 16,
          title: 'Third-Party Feeds',
          text: 'Integration with established research and signal providers you may already want to work with.',
        },
      ],
      outro: '<p>You can choose one source or combine several, depending on your clients and budget.</p>',
    }),
    mediaSplit({
      title: 'How Clients Receive Signals',
      items: [
        '<strong>Inside your web trading platform</strong>, right next to the chart',
        '<strong>In your branded mobile app</strong>, with push notifications',
        "<strong>Through your trader's room</strong> as a dedicated signals section",
        '<strong>By email</strong> as daily or weekly digests',
        '<strong>Through messaging channels</strong> such as Telegram, branded under your name',
      ],
      after: '<p>Everything carries your brand, so clients see the signals as part of your service.</p>',
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/city-skyline.webp',
        alt: 'City skyline with a business district',
        width: 666,
        height: 666,
      },
      title: 'Why Brokers Offer Signals',
      items: [
        '<strong>Higher engagement.</strong> Clients log in more often to check new ideas.',
        '<strong>More active traders.</strong> Fresh setups give hesitant clients a reason to place trades.',
        `<strong>Better retention.</strong> Clients who feel supported are less likely to move to another broker.`,
        '<strong>Stronger onboarding.</strong> New traders get guidance from day one.',
        '<strong>A clear selling point.</strong> Signals and analysis help you stand out in marketing.',
      ],
    }),
    proseSplit({
      title: 'Built With Compliance in Mind',
      text: `<p>Signals can be sensitive from a regulatory point of view, so we build in safeguards from the start:</p>
<ul><li>Risk warnings and disclaimers on every signal</li><li>Clear wording that signals are information, not personal advice</li><li>Settings to restrict access by region or client type</li><li>Records of everything published, for audit purposes</li></ul>
<p>Rules differ by jurisdiction, so always confirm requirements with your compliance team before launching.</p>`,
      tinted: true,
    }),
    cardSteps({
      title: 'How We Set It Up',
      badge: '<strong>Typical timeline: 1 to 3 weeks.</strong>',
      cards: [
        {
          title: 'Planning',
          text: 'We discuss your client base, instruments, preferred signal sources and delivery channels.',
        },
        {
          title: 'Content Setup',
          text: 'We choose the right mix of analyst, algorithmic or third-party signals for your brokerage.',
        },
        {
          title: 'Integration',
          text: "Signals are connected to your web platform, mobile app, trader's room and messaging channels.",
        },
        {
          title: 'Branding and Compliance',
          text: 'We apply your branding and add the disclaimers your jurisdiction requires.',
        },
        {
          title: 'Launch',
          text: 'Signals go live for your clients, with performance and engagement reporting for your team.',
        },
      ],
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/office-desk-computer.webp',
        alt: 'Person working at a desktop computer',
        width: 1500,
        height: 1000,
      },
      title: "Who It's For",
      items: [
        '<strong>Retail brokers</strong> with many beginner and intermediate traders',
        '<strong>Brokers struggling with inactive accounts</strong> after the first deposit',
        '<strong>IBs and introducing partners</strong> who want to give their clients added value',
        '<strong>Brokers in emerging markets</strong>, where traders often look for guidance',
        '<strong>Education-focused brokerages</strong> that combine signals with learning content',
      ],
    }),
    faq({
      items: [
        {
          question: 'What are forex signals?',
          answer: `<strong>Forex signals</strong> are trade ideas or alerts that suggest when to buy or sell a currency pair or other instrument, usually with entry, stop loss and take profit levels. Clients decide for themselves whether to act on them.`,
        },
        {
          question: 'Are signals guaranteed to be profitable?',
          answer:
            'No. No signal service can promise profits, and trading always carries risk. Signals are information to help clients make their own decisions.',
        },
        {
          question: 'Can signals be shown inside MT4 or MT5?',
          answer: 'Yes. They can appear in your web platform, mobile app or through a plugin, depending on your setup.',
        },
        {
          question: 'Can I brand the signals as my own?',
          answer: 'Yes. All signals and reports carry your branding across every channel.',
        },
        {
          question: 'Can I restrict signals to certain clients?',
          answer: 'Yes. You can limit access by account type, deposit level or region.',
        },
        {
          question: 'How much does it cost?',
          answer:
            'It depends on the signal sources, instruments and delivery channels you choose. Contact us for a quote.',
        },
      ],
    }),
    cta({
      title: 'Keep Your Clients Informed and Active',
      text: `<p>Clients who feel supported trade more and stay longer. Talk to us about adding a branded signals service to your brokerage.</p>`,
      buttons: [
        { label: 'Get Started', href: '/pages/contact-us.html' },
        { label: 'Request a Demo', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
