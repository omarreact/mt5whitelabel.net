'use strict';

const { pageHero, proseSplit, cardGrid, mediaSplit, cta } = require('../components');

module.exports = {
  title: 'Blog: Forex Brokerage Guides and News | mt5whitelabel.net',
  description:
    'Practical articles on starting, running and growing a brokerage, from licensing and technology to liquidity, payments and marketing.',
  shareTitle: 'Forex Brokerage Blog: Insights, Guides and Industry News',
  sections: [
    pageHero({
      eyebrow: 'Blog',
      title: 'Forex Brokerage Blog: Insights, Guides and Industry News',
      lead: 'Practical articles on starting, running and growing a brokerage, from licensing and technology to liquidity, payments and marketing.',
      photos: [
        {
          src: '/images/banners/city-skyline.webp',
          alt: 'City skyline with a business district',
          width: 666,
          height: 666,
        },
        {
          src: '/images/banners/office-desk-computer.webp',
          alt: 'Person working at a desktop computer',
          width: 1500,
          height: 1000,
        },
      ],
    }),
    proseSplit({
      title: 'Knowledge for Brokers, Written by People Who Know the Industry',
      text: `<p>Running a brokerage means making decisions every week that affect your costs, your compliance and your clients. Getting good information shouldn't be hard. Our <strong>forex brokerage blog</strong> shares straightforward advice drawn from real setups, real regulator conversations and real problems brokers face.</p>
<p>Whether you're still planning your launch or already managing thousands of traders, you'll find guides here that help you make better decisions with fewer surprises.</p>`,
    }),
    cardGrid({
      title: 'Browse by Category',
      cards: [
        {
          shape: 2,
          title: 'Starting a Brokerage',
          text: 'Step-by-step guides on business models, budgets, timelines and what you actually need on day one.',
        },
        {
          shape: 3,
          title: 'Licensing and Regulation',
          text: 'Jurisdiction comparisons, licence requirements, capital rules and updates from regulators around the world.',
        },
        {
          shape: 4,
          title: 'Trading Platforms',
          text: 'MT4, MT5, white label, grey label, web trading and mobile apps explained in plain language.',
        },
        {
          shape: 5,
          title: 'Liquidity and Risk',
          text: 'How liquidity providers, bridges, A-book, B-book and hybrid models work, and how to manage exposure.',
        },
        {
          shape: 6,
          title: 'CRM and Back Office',
          text: 'Client onboarding, KYC, IB management, reporting and automation for brokerage operations.',
        },
        {
          shape: 7,
          title: 'Payments and Banking',
          text: 'Finding forex-friendly PSPs, setting up payment routing and keeping your banking stable.',
        },
        {
          shape: 8,
          title: 'Marketing and Growth',
          text: 'SEO, social media, affiliate programmes, client retention and compliant advertising.',
        },
        {
          shape: 9,
          title: 'Prop Trading Firms',
          text: 'Setting up evaluations, platform choices, risk rules and payouts for prop firms.',
        },
        {
          shape: 10,
          title: 'Industry News',
          text: 'Regulatory changes, technology updates and market trends that affect brokers.',
        },
      ],
    }),
    mediaSplit({
      title: 'Popular Topics',
      items: [
        'How much does it cost to start a forex brokerage?',
        'MT4 vs MT5: which platform should a new broker choose?',
        "White label vs grey label: what's the real difference?",
        'Offshore vs tier-1 licences: choosing the right jurisdiction',
        'How to find payment providers that work with forex brokers',
        'A-book, B-book or hybrid: picking an execution model',
        'What to look for in a forex CRM',
        'How to build an IB programme that actually brings in clients',
      ],
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/team-meeting.webp',
        alt: 'Business team meeting around a table',
        width: 960,
        height: 633,
      },
      title: 'Why Read Our Blog',
      items: [
        `<strong>Practical, not theoretical.</strong> Every article is written to help you make a real decision.`,
        `<strong>Plain language.</strong> We explain technical and regulatory topics without unnecessary jargon.`,
        '<strong>Up to date.</strong> We revisit our guides as rules, technology and costs change.',
        '<strong>Honest.</strong> We cover the downsides as well as the benefits, so you can plan properly.',
      ],
    }),
    cta({
      title: 'Stay Updated',
      text: `<p>Get new guides, regulatory updates and industry insights delivered straight to your inbox. No spam, just useful content for brokers.</p>`,
      buttons: [{ label: 'Subscribe to Our Newsletter', href: '/pages/contact-us.html' }],
    }),
    cta({
      title: "Have a Question We Haven't Covered?",
      text: `<p>If you can't find what you're looking for, ask us directly. Our team is happy to talk through your plans and point you in the right direction.</p>`,
      buttons: [
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
        { label: 'Book a Free Consultation', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
