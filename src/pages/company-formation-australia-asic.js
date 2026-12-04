'use strict';

const { pageHero, proseSplit, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Australia Company Formation and ASIC Licence',
  description:
    "Build a brokerage under one of the world's most respected regulators, with guidance from company registration through to your Australian Financial Services Licence.",
  shareTitle: 'Australia Company Formation and ASIC Licence for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'Australia (ASIC)',
      muted: 'for Forex Brokers',
      title: 'Australia Company Formation and ASIC Licence',
      lead: "Build a brokerage under one of the world's most respected regulators, with guidance from company registration through to your Australian Financial Services Licence.",
      buttons: [
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
        { label: 'Request a Proposal', href: '/pages/contact-us.html' },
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
      title: 'A Tier-1 Licence Clients Recognise Instantly',
      text: `<p>Australia has long been one of the most important markets for forex and CFD trading. Some of the industry's biggest names started here, and an ASIC licence is still treated as a mark of quality by traders, banks and liquidity providers around the world.</p>
<p>To issue forex and CFD products in Australia, brokers need an <strong>Australian Financial Services Licence</strong> (AFSL) from the Australian Securities and Investments Commission (ASIC), with the right authorisations for dealing in and making a market for derivatives and foreign exchange contracts.</p>`,
    }),
    mediaSplit({
      title: 'Why Brokers Choose Australia',
      items: [
        '<strong>Global credibility.</strong> ASIC is recognised as a tier-1 regulator.',
        `<strong>Strong partners.</strong> Banks, prime brokers and liquidity providers are comfortable working with ASIC-licensed firms.`,
        '<strong>A mature trading market.</strong> Australia has an active base of experienced traders.',
        '<strong>Asia-Pacific time zone.</strong> A natural base for serving clients across the region.',
        '<strong>Clear legal framework.</strong> Well-established laws, courts and regulatory guidance.',
      ],
    }),
    proseSplit({
      title: 'Capital Requirements',
      text: `<p>Retail OTC derivative issuers must hold net tangible assets of the greater of AUD 1 million or 10% of average revenue, at all times. Part of this must be held in cash or cash equivalents and the rest in liquid assets. You'll also need to meet cash flow and solvency requirements.</p>`,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/office-desk-computer.webp',
        alt: 'Person working at a desktop computer',
        width: 1500,
        height: 1000,
      },
      title: 'Retail Client Protections',
      intro: `<p>ASIC places strict conditions on CFDs offered to retail clients through its product intervention order, including:</p>`,
      items: [
        'Leverage limits from 30:1 down to 2:1 depending on the asset',
        'Automatic margin close-out to protect client accounts',
        'Negative balance protection',
        'A ban on most inducements, such as bonuses and rebates',
        'Clear risk warnings',
      ],
      after: `<p>ASIC has proposed extending these rules well beyond their current expiry. Brokers also need to meet design and distribution obligations, which means defining a target market for each product and taking reasonable steps to sell only to clients in that market. ASIC actively enforces these rules, including cases involving the misclassification of retail clients as wholesale.</p>`,
    }),
    proseSplit({
      title: 'What ASIC Expects',
      text: `<ul><li>An Australian company with directors who meet fit and proper standards</li><li>Responsible managers with relevant knowledge and experience</li><li>Financial resources that meet ASIC's capital and liquidity rules</li><li>Compliance, risk management and AML/CTF frameworks</li><li>Client money handling that meets Australian rules</li><li>Membership of the Australian Financial Complaints Authority (AFCA)</li><li>Product disclosure statements and target market determinations</li><li>Adequate technology, staffing and outsourcing controls</li></ul>`,
      tinted: true,
    }),
    cardSteps({
      title: 'Our Australian Setup Process',
      badge: '<strong>Typical timeline: 6 to 12 months</strong>, depending on the quality of your application.',
      cards: [
        { title: 'Feasibility Review', text: 'We look at your business model, budget, team and target clients.' },
        { title: 'Company Registration', text: 'Your Australian company is registered and your structure is set up.' },
        {
          title: 'Team and Responsible Managers',
          text: 'We help you identify responsible managers and plan your governance.',
        },
        {
          title: 'AFSL Application',
          text: 'We help prepare your application, policies, financial statements and supporting documents.',
        },
        { title: 'ASIC Assessment', text: "We support you through ASIC's review and any questions they raise." },
        {
          title: 'Licence and Launch',
          text: "Once you're licensed, we help with trading technology, liquidity, CRM and payments.",
        },
      ],
    }),
    faq({
      items: [
        {
          question: 'What licence do forex brokers need in Australia?',
          answer: `Brokers need an <strong>Australian Financial Services Licence</strong> from ASIC, with the right authorisations for derivatives and foreign exchange.`,
        },
        {
          question: 'How much capital is required?',
          answer:
            'Retail OTC derivative issuers must hold net tangible assets of at least AUD 1 million or 10% of average revenue, whichever is greater.',
        },
        {
          question: 'Can I offer high leverage to retail clients?',
          answer: "No. ASIC's product intervention order limits leverage, starting at 30:1 on major currency pairs.",
        },
        {
          question: 'Can I offer bonuses?',
          answer: 'Generally no. Most inducements to retail CFD clients are banned.',
        },
        {
          question: 'Do I need to be based in Australia?',
          answer:
            'Yes. ASIC expects a real Australian presence, with responsible managers who can actually supervise the business.',
        },
        { question: 'How long does it take?', answer: 'Most AFSL applications take 6 to 12 months.' },
      ],
    }),
    cta({
      title: 'Build a Brokerage Traders Trust',
      text: `<p>An ASIC licence is a long-term investment in credibility. Talk to us about your plans, and we'll help you map a clear path to authorisation.</p>`,
      buttons: [
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
