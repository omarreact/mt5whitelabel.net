'use strict';

const { pageHero, proseSplit, mediaSplit, cardGrid, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Forex PSP Solutions for Brokers | mt5whitelabel.net',
  description:
    'Get access to payment service providers that actually work with forex brokers, plus merchant accounts, processing and payouts that hold up as you grow.',
  shareTitle: 'Forex PSP Solutions for Brokers',
  sections: [
    pageHero({
      eyebrow: 'Forex PSP',
      muted: 'for Brokers',
      title: 'Forex PSP Solutions',
      lead: 'Get access to payment service providers that actually work with forex brokers, plus merchant accounts, processing and payouts that hold up as you grow.',
      buttons: [
        { label: 'Find a PSP', href: '/pages/contact-us.html' },
        { label: 'Speak to an Advisor', href: '/pages/contact-us.html' },
      ],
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
      title: 'Why Finding a PSP Is So Hard for Brokers',
      text: `<p>Ask any broker about their biggest headache, and payments usually come up within the first five minutes. Mainstream processors often won't touch forex. The ones that do may freeze accounts with little warning, hold reserves for months or shut you down after a run of chargebacks.</p>
<p>A reliable <strong>forex PSP</strong> makes all the difference. You need a provider that understands leveraged trading, accepts your jurisdiction and can handle your volumes without pulling the plug when things get busy. Finding one alone can take months. We help you get there much faster.</p>`,
    }),
    mediaSplit({
      title: 'What a Forex PSP Does for You',
      intro: `<p>A payment service provider handles the money side of your brokerage. It processes client deposits, sends withdrawals, manages currency conversion and settles funds into your business accounts. For brokers, the right PSP also brings:</p>`,
      items: [
        'Merchant accounts approved for high-risk activity',
        'Higher approval rates on card transactions',
        'Local payment methods in the regions you target',
        'Fraud tools built for trading environments',
        'Stable settlement you can plan your cash flow around',
      ],
    }),
    cardGrid({
      title: 'How We Help',
      cards: [
        {
          shape: 14,
          title: 'PSP Matching',
          text: 'We look at your licence, entity location, target markets and expected volumes, then introduce you to providers that are a realistic fit, not ones that will reject you on day one.',
        },
        {
          shape: 15,
          title: 'Onboarding Support',
          text: 'We help you prepare the documents PSPs usually ask for, such as company records, licence details, compliance policies, website requirements and processing history.',
        },
        {
          shape: 16,
          title: 'Multiple Provider Setup',
          text: "Relying on one PSP is risky. We help you build a mix of primary and backup providers so a single account closure doesn't stop your business.",
        },
        {
          shape: 17,
          title: 'Technical Connection',
          text: "Once you're approved, we connect each PSP to your CRM, trader's room and MT4 or MT5 server.",
        },
        {
          shape: 18,
          title: 'Ongoing Optimisation',
          text: 'We review approval rates, decline reasons and fees, and help you shift volume to the providers performing best.',
        },
      ],
    }),
    cardGrid({
      title: 'Types of Providers in Our Network',
      cards: [
        {
          shape: 19,
          title: 'Card Acquirers',
          text: 'High-risk-friendly acquiring banks and processors for Visa and Mastercard deposits.',
        },
        {
          shape: 20,
          title: 'Alternative Payment Providers',
          text: 'E-wallets, instant bank transfers and open banking solutions.',
        },
        {
          shape: 21,
          title: 'Regional Specialists',
          text: 'Providers focused on Asia, Africa, Latin America, the Middle East and Europe, offering local methods clients there prefer.',
        },
        {
          shape: 22,
          title: 'Crypto Processors',
          text: 'Gateways for stablecoin and crypto deposits, with options to settle in fiat.',
        },
        {
          shape: 23,
          title: 'Payout Providers',
          text: 'Services for fast withdrawals and bulk payouts to clients, IBs and funded traders.',
        },
      ],
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/team-meeting.webp',
        alt: 'Business team meeting around a table',
        width: 960,
        height: 633,
      },
      title: 'What PSPs Look For',
      intro: '<p>Being ready speeds everything up. Most forex-friendly PSPs will want to see:</p>',
      items: [
        'A registered company and, in most cases, a valid licence',
        'Clear KYC and AML policies',
        'A complete, compliant website with terms, privacy policy and risk disclosures',
        'Details of your target countries and expected monthly volume',
        'Previous processing statements, if you have them',
      ],
      after: `<p>Missing something? We'll tell you what to fix before you apply, so you don't waste an application.</p>`,
    }),
    cardSteps({
      title: 'Our Process',
      cards: [
        { title: 'Business Review', text: 'We go over your structure, licence, markets and payment needs.' },
        {
          title: 'Readiness Check',
          text: 'We flag any gaps in your documents, policies or website that could hold up approval.',
        },
        { title: 'PSP Introductions', text: 'We connect you with providers that match your profile.' },
        {
          title: 'Application Support',
          text: "We help you through each provider's onboarding and answer their questions along the way.",
        },
        {
          title: 'Integration and Launch',
          text: 'Approved PSPs are connected to your systems, tested and switched on.',
        },
      ],
      outro: `<p><strong>Timelines vary by provider</strong>, from a couple of weeks to a few months, depending on their due diligence.</p>`,
    }),
    proseSplit({
      title: "Who It's For",
      text: `<ul><li><strong>New brokers</strong> who need their first payment providers in place before launch</li><li><strong>Brokers who've lost a PSP</strong> and need a replacement quickly</li><li><strong>Brokers relying on a single provider</strong> who want backups</li><li><strong>Brokers entering new regions</strong> that need local payment options</li><li><strong>Prop firms</strong> collecting evaluation fees and paying out to traders</li></ul>`,
      tinted: true,
    }),
    faq({
      items: [
        {
          question: 'What is a forex PSP?',
          answer:
            'A forex PSP is a payment service provider willing to process transactions for forex and CFD brokers. It handles client deposits, withdrawals and settlements for businesses that most mainstream processors consider high risk.',
        },
        {
          question: 'Can you guarantee PSP approval?',
          answer:
            'No one honestly can. Every provider runs its own checks. What we do is match you with providers likely to accept your profile and help you present a strong application.',
        },
        {
          question: 'Do I need a licence to get a PSP?',
          answer:
            'Most providers require one, though the type they accept varies. Some work with offshore licences, others only with tier-1 regulation.',
        },
        {
          question: 'How many PSPs should a broker have?',
          answer:
            "At least two or three, ideally covering cards, alternative methods and a backup. That way, one closure doesn't stop deposits.",
        },
        {
          question: 'How long does onboarding take?',
          answer: 'It depends on the provider. Some approve in a couple of weeks, while others take a few months.',
        },
        {
          question: 'Do you charge for PSP introductions?',
          answer: 'Our fees depend on the support you need. Contact us to talk through the options.',
        },
      ],
    }),
    cta({
      title: 'Get the Payment Partners Your Brokerage Needs',
      text: `<p>Don't let payments be what holds your business back. Talk to us about finding forex-friendly providers that fit your licence, your markets and your growth plans.</p>`,
      buttons: [
        { label: 'Get Started', href: '/pages/contact-us.html' },
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
