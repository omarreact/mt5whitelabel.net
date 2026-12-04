'use strict';

const { pageHero, proseSplit, cardGrid, cardSteps, mediaSplit, faq, cta } = require('../components');

module.exports = {
  title: 'MT4 and MT5 Plugins for Forex Brokers | mt5whitelabel.net',
  description:
    'Add the tools your trading server is missing, from risk controls and bonuses to swap-free accounts and prop firm rules, without rebuilding your setup.',
  shareTitle: 'MT4 and MT5 Plugins for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'Plugins',
      muted: 'for Forex Brokers',
      title: 'MT4 and MT5 Plugins',
      lead: 'Add the tools your trading server is missing, from risk controls and bonuses to swap-free accounts and prop firm rules, without rebuilding your setup.',
      buttons: [
        { label: 'Browse Plugins', href: '/pages/contact-us.html' },
        { label: 'Request a Custom Plugin', href: '/pages/contact-us.html' },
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
      title: 'Your Platform, Only Better',
      text: `<p>MT4 and MT5 are strong platforms out of the box, but they weren't built to handle every way a broker wants to run things. Maybe you need to stop a client from opening oversized positions during news. Or offer Islamic accounts in a new market. Or apply rebates automatically instead of calculating them by hand every month.</p>
<p>That's what plugins are for. Our <strong>MT4 and MT5 plugins</strong> run directly on your trading server and add features, automate tasks and give you tighter control over your brokerage. Install only what you need, and add more as you grow.</p>`,
    }),
    cardGrid({
      title: 'Risk Management Plugins',
      cards: [
        {
          shape: 12,
          title: 'Exposure Monitor',
          text: 'Track net exposure by symbol, group and client in real time, with alerts when limits are crossed.',
        },
        {
          shape: 13,
          title: 'Negative Balance Protection',
          text: 'Automatically resets accounts that fall below zero after a fast market, which many regulators now expect brokers to provide.',
        },
        {
          shape: 14,
          title: 'Max Lot and Position Limits',
          text: 'Set caps on trade size, open positions or total volume per account, group or symbol.',
        },
        {
          shape: 15,
          title: 'Toxic Flow Detection',
          text: 'Flags trading patterns like latency arbitrage and scalping abuse so your dealing desk can review and respond.',
        },
        {
          shape: 16,
          title: 'Auto Stop-Out Manager',
          text: "Custom margin call and stop-out rules that go beyond the platform's default settings.",
        },
      ],
    }),
    cardGrid({
      title: 'Account and Trading Plugins',
      cards: [
        {
          shape: 17,
          title: 'Swap-Free (Islamic) Accounts',
          text: 'Remove overnight swaps for eligible clients and replace them with an admin fee if you choose, while keeping full control over abuse.',
        },
        {
          shape: 18,
          title: 'Spread and Markup Manager',
          text: 'Apply different markups by group, symbol or time of day without touching your liquidity feed.',
        },
        {
          shape: 19,
          title: 'Commission Manager',
          text: 'Set flexible commission structures per lot, per million or as a percentage, by account type.',
        },
        {
          shape: 20,
          title: 'News Trading Filter',
          text: 'Restrict trading or widen limits around high-impact economic events.',
        },
        {
          shape: 21,
          title: 'Hedging and Netting Controls',
          text: 'Enforce rules on how clients can hedge or net positions, depending on your account types.',
        },
      ],
    }),
    cardGrid({
      title: 'Growth and Marketing Plugins',
      cards: [
        {
          shape: 22,
          title: 'Bonus Manager',
          text: 'Run deposit bonuses, credit bonuses and trading volume rewards, with conditions for withdrawal and automatic removal.',
        },
        {
          shape: 23,
          title: 'IB Auto-Rebate',
          text: 'Calculates and credits IB rebates in real time based on client trading volume, so there are no month-end spreadsheets.',
        },
        {
          shape: 24,
          title: 'Loyalty and Cashback',
          text: 'Reward active traders with cashback or points tied to their trading activity.',
        },
        {
          shape: 25,
          title: 'Copy Trading',
          text: 'Let clients follow strategy providers and copy their trades automatically across accounts.',
        },
        {
          shape: 26,
          title: 'PAMM and MAM',
          text: 'Allocate trades from a master account across multiple investor accounts.',
        },
      ],
    }),
    cardSteps({
      title: 'Prop Firm Plugins',
      eyebrow: 'Highlights',
      cards: [
        {
          shape: 27,
          title: 'Challenge and Evaluation Rules',
          text: 'Daily drawdown, maximum loss, profit targets, minimum trading days and consistency rules, all enforced automatically.',
        },
        {
          shape: 28,
          title: 'Account Phase Automation',
          text: 'Moves traders from evaluation to verification to funded stages once they meet the conditions.',
        },
        {
          shape: 29,
          title: 'Trader Payout Tracking',
          text: 'Calculates profit splits and tracks payouts for funded traders.',
        },
      ],
    }),
    mediaSplit({
      title: 'Custom Plugin Development',
      intro: `<p>Can't find what you need? Our developers build custom plugins for MT4 and MT5 based on your exact requirements. Common requests include:</p>`,
      items: [
        'Custom risk rules for specific client groups',
        'Automated reports for compliance or finance teams',
        'Integrations with internal tools or third-party services',
        'Unique account types or trading conditions',
      ],
      after: `<p>We scope the work, agree on a timeline and test everything thoroughly before it reaches your live server.</p>`,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/city-skyline.webp',
        alt: 'City skyline with a business district',
        width: 666,
        height: 666,
      },
      title: 'Why Brokers Use Our Plugins',
      items: [
        '<strong>Built for both MT4 and MT5</strong>, with stable, tested code',
        '<strong>No disruption</strong> to your live server during installation',
        '<strong>Simple admin panels</strong> your team can manage without a developer',
        '<strong>Regular updates</strong> to stay compatible with new platform builds',
        '<strong>Responsive support</strong> from engineers who wrote the code',
      ],
    }),
    cardSteps({
      title: 'How It Works',
      cards: [
        {
          title: 'Choose Your Plugins',
          text: "Tell us what you need, or describe a problem and we'll suggest the right tools.",
        },
        { title: 'Configuration', text: 'We set up each plugin with your rules, groups and limits.' },
        {
          title: 'Testing',
          text: "Plugins are tested on a demo server first, so nothing affects live clients until you're happy.",
        },
        { title: 'Installation', text: 'We install on your live server, usually outside trading hours.' },
        { title: 'Ongoing Support', text: 'We handle updates, fixes and adjustments as your needs change.' },
      ],
      outro: `<p><strong>Most standard plugins are live within a few days.</strong> Custom builds take longer depending on complexity.</p>`,
    }),
    faq({
      items: [
        {
          question: 'What are MT4 and MT5 plugins?',
          answer: `<strong>MT4 and MT5 plugins</strong> are server-side add-ons that extend what the trading platform can do. They add features like risk controls, bonuses, rebates and custom account rules directly on your trading server.`,
        },
        {
          question: 'Can I install plugins on a white label?',
          answer:
            'It depends on your provider. White labels often have restrictions, while grey label and full licence setups usually allow third-party plugins.',
        },
        {
          question: 'Will plugins slow down my server?',
          answer: "Not when they're well built. Our plugins are designed for performance and tested under heavy load.",
        },
        {
          question: 'Can you build a plugin to my exact requirements?',
          answer: 'Yes. We develop custom plugins for both MT4 and MT5.',
        },
        {
          question: 'How is pricing structured?',
          answer:
            'Most plugins come with a one-time setup fee and a monthly licence. Custom development is quoted separately.',
        },
        {
          question: 'Do plugins work with my existing CRM?',
          answer:
            "Many of them, such as rebates, bonuses and payouts, can sync with your CRM. We'll confirm compatibility during setup.",
        },
      ],
    }),
    cta({
      title: 'Get More Out of Your Trading Server',
      text: `<p>The right plugins save your team hours, protect your margins and give clients features they can't get elsewhere. Tell us what you need, and we'll help you build the right setup.</p>`,
      buttons: [
        { label: 'Get Started', href: '/pages/contact-us.html' },
        { label: 'Talk to a Developer', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
