'use strict';

const { pageHero, proseSplit, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Belize Company Formation and FSC Licence',
  description:
    "Set up an international brokerage under Belize's Financial Services Commission (formerly the IFSC), one of the longest-established offshore regulators for forex and…",
  shareTitle: 'Belize Company Formation and FSC Licence for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'Belize (FSC)',
      muted: 'for Forex Brokers',
      title: 'Belize Company Formation and FSC Licence',
      lead: "Set up an international brokerage under Belize's Financial Services Commission (formerly the IFSC), one of the longest-established offshore regulators for forex and CFD brokers.",
      buttons: [
        { label: 'Start Your Application', href: '/pages/contact-us.html' },
        { label: 'Get a Free Consultation', href: '/pages/contact-us.html' },
      ],
      photos: [
        {
          src: '/images/banners/office-desk-computer.webp',
          alt: 'Person working at a desktop computer',
          width: 1500,
          height: 1000,
        },
        {
          src: '/images/banners/team-meeting.webp',
          alt: 'Business team meeting around a table',
          width: 960,
          height: 633,
        },
      ],
    }),
    proseSplit({
      title: 'A Long-Standing Name in Offshore Brokerage',
      text: `<p>Belize was one of the first offshore jurisdictions to take forex regulation seriously. For years, its regulator was known as the International Financial Services Commission (IFSC), and several well-known global brokers still hold a Belize licence for their international clients.</p>
<p>Today, brokers are licensed by the Financial Services Commission (FSC), which replaced the IFSC under a 2023 law. A <strong>Belize forex licence</strong> sits at the higher end of offshore options, with stronger capital requirements than many alternatives and a regulator with a long track record.</p>`,
    }),
    mediaSplit({
      title: 'Why Brokers Choose Belize',
      items: [
        `<strong>Established regulator.</strong> Decades of experience supervising international financial businesses.`,
        `<strong>Recognised by the industry.</strong> Many liquidity providers and payment partners are familiar with Belize-licensed brokers.`,
        `<strong>Flexible trading conditions.</strong> More room on leverage and products than tier-1 jurisdictions.`,
        '<strong>Americas time zone.</strong> A good base for serving clients in Latin America and beyond.',
        '<strong>English-speaking, common-law jurisdiction.</strong>',
        `<strong>Tax-efficient structure</strong> for international business. Speak with a tax adviser about your setup.`,
      ],
    }),
    mediaSplit({
      photo: { src: '/images/banners/abstract-teal-waves.webp', alt: '', width: 1000, height: 1000 },
      title: 'Key Requirements',
      items: [
        'A Belize company with a registered agent',
        'Fully paid-up, unimpaired capital deposited in line with FSC capital regulations',
        'A physical address in Belize and compliance with economic substance rules',
        'Fit and proper directors, shareholders and key staff',
        'A detailed business plan and financial projections',
        'AML, KYC and risk management policies',
        'A qualified compliance officer',
        'Audited financial statements and regular reporting',
      ],
      after: `<p>Belize-licensed brokers may not accept Belize residents as clients or trade the Belize dollar.</p>`,
    }),
    proseSplit({
      title: 'Capital Requirements',
      text: `<p>Belize has historically required brokers dealing in derivatives and securities to hold US$500,000 in paid-up capital. The current figures are set under the FSC's capital requirement regulations, and we'll confirm the exact amount for your licence type during your assessment.</p>`,
    }),
    cardSteps({
      title: 'Our Belize Setup Process',
      badge: '<strong>Typical timeline: 4 to 8 months.</strong>',
      cards: [
        { title: 'Consultation', text: 'We review your business model, markets and budget.' },
        {
          title: 'Company Formation',
          text: 'Your Belize company is incorporated through a licensed registered agent.',
        },
        {
          title: 'Application Preparation',
          text: 'We help prepare your business plan, policies, projections and FSC application forms.',
        },
        {
          title: 'Capital and Substance',
          text: 'We guide you through depositing capital and meeting local presence requirements.',
        },
        { title: 'FSC Review', text: "Your application is submitted, and we support you through the FSC's questions." },
        {
          title: 'Licence and Launch',
          text: "Once you're approved, we help set up your platform, liquidity, CRM and payments.",
        },
      ],
    }),
    proseSplit({
      title: 'Who It Suits',
      text: `<ul><li><strong>Brokers targeting Latin America</strong> and other international markets</li><li><strong>Established brokers</strong> setting up an international entity</li><li><strong>Offshore brokers upgrading</strong> to a more established regulator</li><li><strong>Well-funded start-ups</strong> that want stronger credibility than entry-level jurisdictions</li></ul>`,
      tinted: true,
    }),
    faq({
      items: [
        {
          question: 'Who regulates forex brokers in Belize?',
          answer:
            'The Financial Services Commission (FSC), which replaced the International Financial Services Commission (IFSC).',
        },
        {
          question: 'How much capital do I need for a Belize forex licence?',
          answer: `Capital requirements for a <strong>Belize forex licence</strong> are set by FSC regulations and have historically been US$500,000 for derivatives brokers. We'll confirm the current figure for you.`,
        },
        {
          question: 'Can I accept clients from Belize?',
          answer: "No. Licensed international brokers can't accept Belize residents as clients.",
        },
        {
          question: 'Do I need a local presence?',
          answer: "Yes. You'll need a physical address in Belize and must meet economic substance rules.",
        },
        { question: 'How long does licensing take?', answer: 'Usually 4 to 8 months.' },
        {
          question: 'Is Belize a tier-1 regulator?',
          answer:
            "No. It's an offshore regulator, though one of the more established ones. Many brokers pair it with a stronger licence elsewhere.",
        },
      ],
    }),
    cta({
      title: 'Launch Your International Brokerage',
      text: `<p>Belize offers a solid offshore base with a long regulatory history. Talk to us, and we'll guide you from incorporation to an FSC licence and a brokerage ready for clients.</p>`,
      buttons: [
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
