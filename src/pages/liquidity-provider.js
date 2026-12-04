'use strict';

const { pageHero, proseSplit, cardGrid, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Forex Liquidity Provider for Brokers | mt5whitelabel.net',
  description: 'Institutional-grade pricing across forex and CFDs, with flexible terms for brokers at every stage.',
  shareTitle: 'Forex Liquidity Provider Solutions for Brokers',
  sections: [
    pageHero({
      eyebrow: 'Liquidity Provider',
      muted: 'for Brokers',
      title: 'Forex Liquidity Provider Solutions',
      lead: 'Institutional-grade pricing across forex and CFDs, with flexible terms for brokers at every stage.',
      buttons: [
        { label: 'Open an LP Account', href: '/pages/contact-us.html' },
        { label: 'Request Spreads', href: '/pages/contact-us.html' },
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
      title: 'The Price Your Clients See Starts Here',
      text: `<p>Every quote on your platform comes from somewhere. If that source is thin, slow or unreliable, your clients feel it straight away through wide spreads during news, requotes at busy times and fills that don't match the chart.</p>
<p>Picking the right <strong>liquidity provider</strong> is one of the biggest decisions a broker makes. It affects your pricing, your execution quality, your risk and, in the end, how long clients stay with you. We give brokers access to deep, stable liquidity on terms that make sense for their size.</p>`,
    }),
    cardGrid({
      title: 'What We Offer',
      cards: [
        {
          shape: 12,
          title: 'Deep Order Books',
          text: 'Pricing drawn from banks and non-bank market makers, giving you depth that holds up even when markets move fast.',
        },
        {
          shape: 13,
          title: 'Wide Instrument Range',
          text: 'Over 50 forex pairs, plus spot metals, energies, global indices, stock CFDs and major crypto CFDs.',
        },
        {
          shape: 14,
          title: 'Raw and Marked-Up Feeds',
          text: "Take raw spreads and add your own markup, or choose a pre-set feed if you'd rather keep it simple.",
        },
        {
          shape: 15,
          title: 'FIX API and Bridge Connectivity',
          text: 'Connect through FIX API for direct access, or through the bridge you already use with MT4 or MT5.',
        },
        {
          shape: 16,
          title: 'Full STP Execution',
          text: 'Orders go straight to the market with no dealing desk in between, giving your clients transparent fills.',
        },
        {
          shape: 17,
          title: 'Flexible Margin and Leverage',
          text: 'Margin terms that match your book and account size, reviewed as your volumes grow.',
        },
        {
          shape: 18,
          title: 'Dedicated Account Manager',
          text: 'A named contact who knows your setup and answers quickly when something needs attention.',
        },
      ],
    }),
    proseSplit({
      title: 'Prime of Prime Access',
      text: `<p>Tier-1 banks usually only work directly with very large institutions, and most brokers simply don't meet their minimums. A prime of prime setup solves that. You get access to tier-1 pricing through an intermediary that already holds those relationships, at deposit levels that are realistic for small and mid-sized brokers.</p>
<p>It's the most common route for growing brokerages, and it's what we specialise in.</p>`,
    }),
    mediaSplit({
      title: 'How to Judge a Liquidity Provider',
      intro: '<p>Not every LP is the same. Before you sign with anyone, including us, check these:</p>',
      items: [
        `<strong>Spread quality.</strong> Look at average spreads at different times of day, not just the headline number.`,
        '<strong>Depth.</strong> How much volume can be filled at the quoted price before it moves?',
        '<strong>Execution speed.</strong> Ask for real latency and fill-rate statistics.',
        "<strong>Rejection rate.</strong> Frequent last-look rejections hurt your clients' trust.",
        '<strong>Instrument range.</strong> Make sure they cover everything you plan to offer, now and later.',
        `<strong>Minimum deposit and fees.</strong> Commission per million, platform fees and any hidden costs.`,
        '<strong>Regulation and reputation.</strong> Who regulates them, and what do other brokers say?',
        '<strong>Support.</strong> How quickly do they respond when a feed drops on a Monday morning?',
      ],
      after: "<p>We're happy to share our numbers on all of these.</p>",
    }),
    cardSteps({
      title: 'Getting Started',
      badge: '<strong>Typical onboarding: 1 to 3 weeks.</strong>',
      cards: [
        { title: 'Intro Call', text: 'We learn about your brokerage, client base, instruments and expected volumes.' },
        {
          title: 'Pricing Proposal',
          text: 'You receive spreads, commissions, margin terms and minimum deposit details for your setup.',
        },
        { title: 'Onboarding', text: 'We complete KYC on your business and finalise the agreement.' },
        { title: 'Connection', text: 'We set up FIX API or bridge connectivity to your trading server.' },
        { title: 'UAT Testing', text: 'You test price feeds and execution in a demo environment before going live.' },
        {
          title: 'Go Live',
          text: 'Live pricing starts flowing, and your account manager monitors the first few weeks closely.',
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
      title: 'Who We Work With',
      items: [
        '<strong>Retail forex and CFD brokers</strong> of every size',
        '<strong>White label and grey label brokers</strong> looking to improve on their current pricing',
        '<strong>Hedge funds and money managers</strong> that need reliable execution',
        '<strong>Prop trading firms</strong> that want realistic market pricing for their traders',
        '<strong>Fintech platforms</strong> adding FX or CFD trading to their product',
      ],
    }),
    faq({
      items: [
        {
          question: 'What does a liquidity provider do?',
          answer: `A <strong>liquidity provider</strong> supplies the buy and sell prices brokers stream to their clients, and takes the other side of orders sent to the market. Good LPs offer tight spreads, deep volume and fast execution.`,
        },
        {
          question: 'What is the minimum deposit?',
          answer:
            'It depends on your volumes and the terms you need. We offer options for smaller brokers as well as larger firms. Contact us for details.',
        },
        {
          question: 'Do you work with MT4 and MT5 brokers?',
          answer: 'Yes. We connect through all the major bridges, or directly through FIX API.',
        },
        {
          question: 'Can I use you alongside another LP?',
          answer:
            "Yes. Many brokers use several LPs for better pricing and redundancy, and we're happy to be one of them.",
        },
        {
          question: 'Are your spreads raw or marked up?',
          answer: 'Both options are available. Most brokers take raw pricing and add their own markup.',
        },
        {
          question: 'Do you offer a demo feed?',
          answer: 'Yes. You can test our pricing and execution in a UAT environment before committing.',
        },
      ],
    }),
    cta({
      title: 'Better Liquidity, Better Business',
      text: `<p>Your clients deserve tight spreads and clean fills, and your business deserves a partner who picks up the phone. Get in touch for a pricing proposal built around your brokerage.</p>`,
      buttons: [
        { label: 'Get a Proposal', href: '/pages/contact-us.html' },
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
