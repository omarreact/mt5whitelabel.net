'use strict';

const { pageHero, proseSplit, cardGrid, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Forex Licence Renewal and Maintenance | mt5whitelabel.net',
  description:
    'Stay compliant, keep your licence in good standing and avoid costly regulatory problems with ongoing support from our team.',
  shareTitle: 'Forex Licence Renewal and Maintenance Services',
  sections: [
    pageHero({
      eyebrow: 'Licence Renewal & Maintenance',
      title: 'Forex Licence Renewal and Maintenance Services',
      lead: 'Stay compliant, keep your licence in good standing and avoid costly regulatory problems with ongoing support from our team.',
      buttons: [
        { label: 'Get Compliance Support', href: '/pages/contact-us.html' },
        { label: 'Request a Quote', href: '/pages/contact-us.html' },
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
      title: 'Getting Licensed Is Only the Beginning',
      text: `<p>Many brokers treat licensing as a finish line. In reality, the work continues long after approval. Regulators expect annual renewals, financial reports, audits, AML returns, policy updates and notifications whenever something changes. Miss a deadline and you could face fines, restrictions or even lose your licence.</p>
<p>Our <strong>licence maintenance</strong> service keeps everything on track. We manage the deadlines, prepare the filings and make sure your brokerage keeps meeting the regulator's expectations, so you can stay focused on running the business.</p>`,
    }),
    cardGrid({
      title: 'What We Handle',
      cards: [
        {
          shape: 16,
          title: 'Annual Licence Renewals',
          text: 'We track renewal dates, prepare documents and submit renewals on time, every time.',
        },
        {
          shape: 17,
          title: 'Regulatory Reporting',
          text: 'Periodic financial returns, capital adequacy reports, client money reports and other filings your regulator requires.',
        },
        {
          shape: 18,
          title: 'Audit Coordination',
          text: 'We work with your auditors to make sure annual audited accounts are prepared and submitted on time.',
        },
        {
          shape: 19,
          title: 'AML and Compliance Reviews',
          text: 'Regular reviews of your AML/KYC procedures, risk assessments and client files to catch gaps before the regulator does.',
        },
        {
          shape: 20,
          title: 'Policy and Manual Updates',
          text: 'Keeping your compliance documents up to date as rules change and your business grows.',
        },
        {
          shape: 21,
          title: 'Change Notifications',
          text: 'Handling regulator approvals and notifications for new directors, shareholders, key staff, services or addresses.',
        },
        {
          shape: 22,
          title: 'Capital Monitoring',
          text: 'Helping you track capital and liquidity so you stay above required levels.',
        },
        {
          shape: 23,
          title: 'Regulatory Updates',
          text: 'Clear summaries of new rules that affect your licence, and what you need to do about them.',
        },
        {
          shape: 24,
          title: 'Regulator Correspondence',
          text: 'Support with regulator questions, inspections and information requests.',
        },
      ],
    }),
    mediaSplit({
      title: 'Why It Matters',
      items: [
        '<strong>Avoid penalties.</strong> Late or incorrect filings can bring fines and extra scrutiny.',
        '<strong>Protect your licence.</strong> Ongoing breaches can lead to suspension or cancellation.',
        '<strong>Keep partners happy.</strong> Banks, PSPs and LPs check your regulatory standing regularly.',
        `<strong>Stay ready for growth.</strong> A clean compliance record makes it easier to add licences or services later.`,
        '<strong>Save internal time.</strong> Your team can focus on clients and growth instead of paperwork.',
      ],
    }),
    proseSplit({
      title: 'Jurisdictions Covered',
      text: `<p>We support brokers licensed in a wide range of jurisdictions, including the UK, Cyprus, Australia, the UAE, Mauritius, Seychelles, Labuan, Belize, Vanuatu and others. Each has its own calendar of obligations, and we build a schedule around yours.</p>`,
    }),
    cardSteps({
      title: 'How It Works',
      cards: [
        {
          title: 'Compliance Health Check',
          text: 'We review your current licence status, filings, policies and any outstanding issues.',
        },
        {
          title: 'Compliance Calendar',
          text: 'We build a calendar of every renewal, report and deadline for your licence.',
        },
        {
          title: 'Ongoing Management',
          text: 'We prepare and submit filings, update documents and monitor changes throughout the year.',
        },
        {
          title: 'Regular Check-Ins',
          text: 'You get regular updates on your compliance status and any action you need to take.',
        },
      ],
      cols: 4,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/trading-screens-art.webp',
        alt: 'Illustration of trading charts on dark screens',
        width: 1000,
        height: 1000,
      },
      title: 'Flexible Support Options',
      items: [
        '<strong>Full outsourced maintenance</strong> for brokers without an in-house compliance team',
        '<strong>Support for in-house teams</strong> that need extra hands at busy times',
        '<strong>One-off fixes</strong> for brokers who have fallen behind and need to catch up quickly',
      ],
    }),
    faq({
      items: [
        {
          question: 'What is licence maintenance?',
          answer: `<strong>Licence maintenance</strong> covers all the ongoing work needed to keep a regulatory licence valid, including renewals, reports, audits, policy updates and regulator notifications.`,
        },
        {
          question: 'What happens if I miss a renewal?',
          answer:
            'It depends on the regulator, but it can lead to fines, restrictions or loss of your licence. We help you avoid that.',
        },
        {
          question: "Can you help if I'm already behind on filings?",
          answer: 'Yes. We can review where you stand and help you catch up as quickly as possible.',
        },
        {
          question: 'Do you replace my compliance officer?',
          answer:
            'In some jurisdictions, we can support or work alongside your compliance function. Some roles must legally be held by your own staff.',
        },
        {
          question: 'Do you cover multiple licences?',
          answer: 'Yes. We can manage obligations across several jurisdictions in one calendar.',
        },
        {
          question: 'How is pricing structured?',
          answer:
            'Usually as a monthly or annual fee, depending on your jurisdiction and the level of support you need.',
        },
      ],
    }),
    cta({
      title: 'Keep Your Licence in Good Standing',
      text: `<p>Your licence is one of your most valuable assets, so it's worth protecting. Talk to us about ongoing support that keeps your brokerage compliant all year round.</p>`,
      buttons: [
        { label: 'Get Started', href: '/pages/contact-us.html' },
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
