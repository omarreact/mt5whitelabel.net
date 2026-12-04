'use strict';

const { pageHero, proseSplit, cardGrid, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Forex CRM Built for Modern Brokerages | mt5whitelabel.net',
  description:
    'Manage clients, IBs, payments and compliance from one dashboard that connects directly to your MT4 and MT5 servers.',
  shareTitle: 'Forex CRM Built for Modern Brokerages',
  sections: [
    pageHero({
      eyebrow: 'Forex CRM',
      muted: 'for Modern Brokerages',
      title: 'Forex CRM Built',
      lead: 'Manage clients, IBs, payments and compliance from one dashboard that connects directly to your MT4 and MT5 servers.',
      buttons: [
        { label: 'Request a Demo', href: '/pages/contact-us.html' },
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
      title: 'Stop Running Your Brokerage on Spreadsheets',
      text: `<p>Most brokers start with a mix of tools. One handles sign-ups, another tracks deposits, and someone keeps IB commissions in a spreadsheet that only they understand. It works for a while. Then volumes grow, and suddenly clients are waiting days for withdrawals and your team is chasing missing documents.</p>
<p>Our <strong>forex CRM</strong> puts everything in one place. Client onboarding, KYC, funding, IB management, support and reporting all live inside a single system that syncs with your trading platform in real time. Your team spends less time on admin and more time on clients.</p>`,
    }),
    cardGrid({
      title: 'Core Modules',
      cols: 4,
      cards: [
        {
          shape: 17,
          title: 'Client Onboarding',
          text: 'A clean, mobile-friendly registration flow with custom fields, email verification and automatic account creation on MT4 or MT5. New clients can go from sign-up to a live trading account in minutes.',
        },
        {
          shape: 18,
          title: 'KYC and Compliance',
          text: 'Document uploads, ID verification, proof of address checks and risk scoring. Connect third-party KYC providers for automated checks, and keep a full audit trail for regulators.',
        },
        {
          shape: 19,
          title: "Trader's Room",
          text: 'A branded client portal where traders can open accounts, deposit, withdraw, move funds between accounts and download statements on their own, without contacting support.',
        },
        {
          shape: 20,
          title: 'Payments and Wallets',
          text: 'Built-in connections to payment service providers, cards, bank wires, e-wallets and crypto gateways. Set approval rules, limits and fees for each method.',
        },
        {
          shape: 21,
          title: 'IB and Affiliate Management',
          text: 'Multi-level IB structures, custom commission plans, rebate calculation and automatic payouts. IBs get their own portal to track referrals and earnings.',
        },
        {
          shape: 22,
          title: 'Sales and Retention Tools',
          text: 'Lead management, task assignment, call logs, client tagging and pipeline tracking, so your sales team knows exactly who to follow up with.',
        },
        {
          shape: 23,
          title: 'Support Ticketing',
          text: "Clients raise tickets from the trader's room, and your team handles them from one shared inbox with priority levels and response tracking.",
        },
        {
          shape: 24,
          title: 'Reports and Analytics',
          text: 'Deposits, withdrawals, net funding, IB performance, conversion rates and trading activity, all in real-time dashboards you can export.',
        },
      ],
    }),
    mediaSplit({
      title: 'Why Brokers Switch to Our CRM',
      items: [
        '<strong>Direct MT4 and MT5 integration.</strong> Accounts, balances and trades sync automatically.',
        `<strong>White-labelled.</strong> Your logo, your domain and your colours on every client-facing screen.`,
        `<strong>Role-based access.</strong> Sales, back office, compliance and management each see only what they need.`,
        `<strong>Multi-language support.</strong> Serve clients in their own language across different regions.`,
        `<strong>Secure by design.</strong> Encrypted data, two-factor authentication and detailed activity logs.`,
        '<strong>Scales with you.</strong> It works as well for 200 clients as it does for 20,000.',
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
      intro: '<p>The CRM works with the tools brokers already rely on:</p>',
      items: [
        'MetaTrader 4 and MetaTrader 5',
        'Payment service providers and crypto processors',
        'KYC and AML verification services',
        'Email and SMS gateways',
        'Copy trading and PAMM modules',
        'Marketing and analytics platforms',
      ],
      after: "<p>Need a specific integration that's not listed? Our team can usually build it.</p>",
    }),
    cardSteps({
      title: 'How It Works',
      cards: [
        {
          title: 'Discovery',
          text: 'We map your onboarding flow, compliance needs, payment methods and IB structure.',
        },
        {
          title: 'Setup and Branding',
          text: "The CRM and trader's room get your branding, domain and custom settings.",
        },
        { title: 'Integration', text: 'We connect your trading servers, PSPs and KYC providers.' },
        {
          title: 'Training',
          text: "Your sales, support and back-office teams get hands-on training so they're comfortable from day one.",
        },
        { title: 'Launch and Support', text: 'You go live, and we stay with you for updates, fixes and new features.' },
      ],
      outro: '<p><strong>Most CRM deployments take 1 to 3 weeks.</strong></p>',
    }),
    proseSplit({
      title: "Who It's For",
      text: `<ul><li><strong>New brokers</strong> who want a proper system in place before the first client signs up</li><li><strong>Growing brokerages</strong> that have outgrown manual processes</li><li><strong>Multi-entity brokers</strong> managing clients across different jurisdictions</li><li><strong>IB-driven businesses</strong> that need accurate, automated commission tracking</li><li><strong>Prop trading firms</strong> handling evaluations, payouts and trader accounts</li></ul>`,
      tinted: true,
    }),
    faq({
      items: [
        {
          question: 'What is a forex CRM?',
          answer:
            "It's a client relationship management system built specifically for brokers. It handles onboarding, KYC, payments, IB commissions, support and reporting, and connects directly with trading platforms like MT4 and MT5.",
        },
        {
          question: 'Does the CRM work with both MT4 and MT5?',
          answer: 'Yes. You can connect one or both, and manage all your client accounts from a single dashboard.',
        },
        {
          question: 'Can I use my own payment providers?',
          answer: 'Yes. We integrate with most major PSPs, and we can add new ones on request.',
        },
        {
          question: "Is the trader's room branded?",
          answer: 'Yes. It runs on your domain with your logo and colours, so clients never see a third-party name.',
        },
        {
          question: 'How is pricing structured?',
          answer:
            "There's usually a setup fee followed by a monthly licence. The price depends on the modules and integrations you need. Contact us for a quote.",
        },
        {
          question: 'Can I move data from my current CRM?',
          answer:
            'Yes. We migrate client records, documents, IB structures and transaction history so nothing gets lost.',
        },
      ],
    }),
    cta({
      title: 'See the CRM in Action',
      text: `<p>The best way to judge a CRM is to use it. Book a live demo, and we'll walk you through the system using workflows that match how your brokerage actually runs.</p>`,
      buttons: [
        { label: 'Book a Demo', href: '/pages/contact-us.html' },
        { label: 'Contact Sales', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
