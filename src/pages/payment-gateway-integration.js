'use strict';

const { pageHero, proseSplit, cardGrid, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Payment Gateway Integration for Brokers | mt5whitelabel.net',
  description:
    'Accept deposits and process withdrawals through the payment methods your clients actually use, all connected to your CRM and trading platform.',
  shareTitle: 'Payment Gateway Integration for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'Payment Gateway Integration',
      muted: 'for Forex Brokers',
      title: 'Payment Gateway Integration',
      lead: 'Accept deposits and process withdrawals through the payment methods your clients actually use, all connected to your CRM and trading platform.',
      buttons: [
        { label: 'Get Integrated', href: '/pages/contact-us.html' },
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
      title: "Deposits Shouldn't Be the Hardest Part",
      text: `<p>A trader signs up, passes KYC and is ready to fund. Then the card gets declined. Or the only option is a bank wire that takes four days. Or their local e-wallet simply isn't on the list. You've just lost a client who was ready to trade.</p>
<p>Payments are where many brokerages quietly lose money. Strong <strong>payment gateway integration</strong> fixes that. We connect your brokerage to a wide range of payment providers, set up routing so transactions go through, and link everything to your CRM so funds show up in trading accounts automatically.</p>`,
    }),
    cardGrid({
      title: 'Payment Methods We Support',
      cards: [
        {
          shape: 20,
          title: 'Credit and Debit Cards',
          text: 'Visa, Mastercard and other major card networks, routed through high-risk-friendly acquirers that work with forex brokers.',
        },
        {
          shape: 21,
          title: 'Bank Transfers',
          text: 'International wires, SEPA, local bank transfers and instant banking options in many regions.',
        },
        {
          shape: 22,
          title: 'E-Wallets',
          text: 'Popular digital wallets that traders already use and trust for fast deposits and withdrawals.',
        },
        {
          shape: 23,
          title: 'Local Payment Methods',
          text: 'Regional options such as UPI, local online banking, mobile money and vouchers, depending on your target markets.',
        },
        {
          shape: 24,
          title: 'Cryptocurrency',
          text: 'Deposits and withdrawals in BTC, ETH, USDT and other major coins, with optional auto-conversion to fiat.',
        },
      ],
    }),
    cardGrid({
      title: 'Features That Make Payments Run Smoothly',
      cards: [
        {
          shape: 25,
          title: 'Automatic Account Funding',
          text: "Once a deposit is confirmed, the balance appears in the client's MT4 or MT5 account with no manual work from your team.",
        },
        {
          shape: 26,
          title: 'Smart Routing and Cascading',
          text: "If one processor declines a transaction, it's automatically retried through another. Approval rates go up and fewer clients give up.",
        },
        {
          shape: 27,
          title: 'Multi-Currency Support',
          text: 'Accept payments in multiple currencies and set conversion rules that fit your accounts.',
        },
        {
          shape: 28,
          title: 'Withdrawal Workflows',
          text: 'Approval queues, compliance checks and payouts back to the original payment method, all managed from your back office.',
        },
        {
          shape: 29,
          title: 'Limits and Fees',
          text: 'Set minimum and maximum amounts, daily limits and fees for each method, country or client group.',
        },
        {
          shape: 30,
          title: 'Fraud and Chargeback Protection',
          text: '3D Secure, velocity checks, blacklists and risk scoring to cut down on fraud and expensive chargebacks.',
        },
        {
          shape: 31,
          title: 'Reconciliation and Reporting',
          text: "Every transaction is tracked, matched and reported, so your finance team doesn't have to cross-check spreadsheets at month end.",
        },
      ],
    }),
    proseSplit({
      title: 'Why Brokers Struggle With Payments (and How We Help)',
      text: `<p>Forex is seen as high risk by many banks and processors. That makes it hard for brokers to get approved, keep accounts open and maintain good approval rates. Most brokers end up chasing providers one by one.</p>
<p>We work with payment providers that understand the forex industry. We help you choose the right mix for your licence, your jurisdictions and your client base, and then handle the technical connection. You get working payments faster, with less back and forth.</p>`,
    }),
    mediaSplit({
      title: 'Fully Connected to Your Systems',
      items: [
        "Forex CRM and trader's room",
        'MT4 and MT5 trading servers',
        'KYC and AML verification tools',
        'Accounting and finance software',
        'IB commission and payout systems',
      ],
      after: '<p>Deposits, withdrawals and IB payouts all run through one connected flow.</p>',
    }),
    cardSteps({
      title: 'Our Integration Process',
      badge: `<strong>Typical timeline: 1 to 3 weeks per provider</strong>, depending mostly on how long each PSP's own approval takes.`,
      cards: [
        {
          title: 'Payment Review',
          text: 'We look at your licence, target countries, client profile and existing providers.',
        },
        {
          title: 'Provider Matching',
          text: 'We recommend PSPs that suit your setup and help with the onboarding paperwork where we can.',
        },
        {
          title: 'Technical Integration',
          text: 'Each gateway is connected to your CRM and trading server, with routing, limits and fees configured.',
        },
        {
          title: 'Testing',
          text: 'We run test deposits and withdrawals on every method to confirm funds move correctly from start to finish.',
        },
        {
          title: 'Go Live and Monitor',
          text: 'Payments go live, and we monitor approval rates and help you adjust routing as volumes grow.',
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
      title: "Who It's For",
      items: [
        '<strong>New brokers</strong> setting up payments for the first time',
        '<strong>Brokers with low approval rates</strong> who need better routing and backup processors',
        '<strong>Brokers expanding into new regions</strong> who need local payment methods',
        '<strong>Prop firms</strong> handling evaluation fees and trader payouts',
        '<strong>Brokerages adding crypto</strong> as a deposit and withdrawal option',
      ],
    }),
    faq({
      items: [
        {
          question: 'What does payment gateway integration involve?',
          answer:
            'It means connecting payment providers to your CRM and trading platform, so client deposits and withdrawals are processed securely and update trading accounts automatically.',
        },
        {
          question: 'Can you help us get approved by payment providers?',
          answer:
            "We can introduce you to forex-friendly PSPs and guide you through onboarding. Final approval always depends on the provider's own checks.",
        },
        {
          question: 'Do you support crypto payments?',
          answer:
            'Yes. We can integrate crypto gateways for deposits and withdrawals, with optional conversion to fiat.',
        },
        {
          question: 'Can I keep the payment providers I already use?',
          answer: 'Yes. We can integrate your existing PSPs and add new ones alongside them.',
        },
        {
          question: 'What happens if a payment fails?',
          answer:
            'With cascading enabled, the transaction is automatically retried through a backup processor, so fewer deposits are lost.',
        },
        {
          question: 'How much does integration cost?',
          answer:
            'It depends on the number of providers and the setup involved. Processing fees are charged separately by each PSP. Contact us for a quote.',
        },
      ],
    }),
    cta({
      title: 'Make Funding Easy for Your Clients',
      text: `<p>Every failed deposit is a client you may never get back. Let's set up payments that work across the regions you serve and the methods your traders prefer.</p>`,
      buttons: [
        { label: 'Get Started', href: '/pages/contact-us.html' },
        { label: 'Contact Us', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
