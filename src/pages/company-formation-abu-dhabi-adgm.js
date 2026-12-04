'use strict';

const { pageHero, proseSplit, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Abu Dhabi Company Formation and FSRA Licence',
  description:
    'Build a regulated brokerage in Abu Dhabi Global Market (ADGM), with support from incorporation through to your Financial Services Permission.',
  shareTitle: 'Abu Dhabi Company Formation and FSRA Licence for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'Abu Dhabi (ADGM)',
      muted: 'for Forex Brokers',
      title: 'Abu Dhabi Company Formation and FSRA Licence',
      lead: 'Build a regulated brokerage in Abu Dhabi Global Market (ADGM), with support from incorporation through to your Financial Services Permission.',
      buttons: [
        { label: 'Schedule a Call', href: '/pages/contact-us.html' },
        { label: 'Get a Setup Proposal', href: '/pages/contact-us.html' },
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
      title: "Abu Dhabi's Financial Centre, Built for Serious Firms",
      text: `<p>Abu Dhabi has quietly become one of the strongest places in the region for regulated financial businesses. At its centre is Abu Dhabi Global Market (ADGM), an international financial centre on Al Maryah and Al Reem Islands with its own regulator, its own courts and a legal system based directly on English common law.</p>
<p>Brokers who set up here are regulated by the Financial Services Regulatory Authority (FSRA). An <strong>FSRA licence</strong>, formally called a Financial Services Permission (FSP), is well regarded by banks, liquidity providers and clients. Several established international brokers already run Middle East operations from ADGM.</p>`,
    }),
    mediaSplit({
      title: 'Why Brokers Choose ADGM',
      items: [
        `<strong>English common law applied directly.</strong> Contracts and disputes follow a legal system that international investors know and trust.`,
        `<strong>Independent ADGM Courts.</strong> Commercial disputes are heard in English by experienced judges.`,
        `<strong>A practical, accessible regulator.</strong> The FSRA is known for engaging openly with applicants throughout the process.`,
        '<strong>Full foreign ownership.</strong> No local partner is needed to own your ADGM entity.',
        `<strong>Backing from a capital-rich emirate.</strong> Abu Dhabi is home to some of the world's largest sovereign wealth funds and institutional investors.`,
        `<strong>Regional reach.</strong> Serve clients across the GCC, wider Middle East, Africa and South Asia.`,
        '<strong>Growing ecosystem.</strong> Banks, custodians, law firms and fintechs are all close by.',
      ],
    }),
    cardSteps({
      title: 'FSRA Licence Categories for Brokers',
      eyebrow: 'Highlights',
      intro: `<p>The FSRA assigns firms to prudential categories based on their regulated activities. For forex and CFD brokers, these are the most relevant:</p>`,
      cards: [
        {
          shape: 17,
          title: 'Category 2',
          text: 'For firms dealing in investments as principal, such as market makers that take the other side of client trades on their own account. This category carries a base capital requirement of USD 2 million, before risk-based capital is added.',
        },
        {
          shape: 18,
          title: 'Category 3A',
          text: 'The usual route for brokers dealing as agent or on a matched-principal basis. Many retail forex brokers with Middle East operations hold a Category 3A permission. Base capital is lower than Category 2, though requirements can rise for certain retail leveraged products.',
        },
        {
          shape: 19,
          title: 'Category 4',
          text: 'For firms that only arrange deals or advise, without dealing themselves. It can suit introducing brokers and advisory businesses.',
        },
      ],
      outro: `<p>The actual capital you need is usually the highest of base capital, an expenditure-based minimum and any risk-based requirement. We'll help you model the real number for your business plan.</p>`,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/office-desk-computer.webp',
        alt: 'Person working at a desktop computer',
        width: 1500,
        height: 1000,
      },
      title: 'What Your Application Needs',
      intro: `<p>The FSRA will want clear evidence that your brokerage is well planned, properly funded and run by the right people. Expect to prepare:</p>`,
      items: [
        'A regulatory business plan with three years of financial projections',
        'Proof of capital and source of funds',
        'Details of controllers and shareholders, with fit-and-proper documentation',
        'Approved individuals for key roles, including Senior Executive Officer, Finance Officer, Compliance Officer and MLRO',
        'Compliance, AML, risk management and client money policies',
        'IT, cyber security and outsourcing arrangements',
        'Office space within ADGM',
      ],
    }),
    cardSteps({
      title: 'Our ADGM Setup Process',
      badge: `<strong>Typical timeline: 6 to 12 months</strong>, depending on your category and how complete your application is.`,
      cards: [
        {
          title: 'Strategy Session',
          text: 'We look at your services, target clients, budget and timeline to confirm ADGM suits your plans.',
        },
        {
          title: 'Pre-Application Meeting',
          text: 'The FSRA usually meets applicants before they submit. We help you prepare so the conversation goes smoothly and expectations are clear from the start.',
        },
        {
          title: 'Documentation',
          text: 'We help build your business plan, policies, manuals, projections and application forms.',
        },
        {
          title: 'Formal Application',
          text: 'Your application is submitted to the FSRA, and we support you through their review and any follow-up questions.',
        },
        {
          title: 'In-Principle Approval',
          text: 'Once approved in principle, your entity is registered with the ADGM Registration Authority, capital is deposited and office space is arranged.',
        },
        {
          title: 'Final Permission',
          text: "After the remaining conditions are met, the FSRA issues your Financial Services Permission and you're ready to operate.",
        },
      ],
    }),
    proseSplit({
      title: 'Getting Your Brokerage Trading-Ready',
      text: `<p>While your application moves forward, we can prepare your technology so there's no gap between licence and launch. That covers MT4 or MT5 setup, liquidity connections, forex CRM, payment gateways and server hosting, all built to meet FSRA expectations on systems and controls.</p>`,
    }),
    proseSplit({
      title: 'ADGM or DIFC?',
      text: `<p>Both are respected UAE financial free zones, and both can be strong choices for brokers. The differences come down to regulatory approach, costs, capital rules, location and the client base you want to reach. If you're weighing the two, we'll give you a straight comparison based on your plans.</p>`,
    }),
    faq({
      items: [
        {
          question: 'Who regulates forex brokers in ADGM?',
          answer: 'The Financial Services Regulatory Authority (FSRA) regulates all financial services firms in ADGM.',
        },
        {
          question: 'What is a Financial Services Permission?',
          answer: `It's the formal name for an <strong>FSRA licence</strong>. It sets out which regulated activities your firm is allowed to carry out.`,
        },
        {
          question: 'How much capital is required?',
          answer:
            'It depends on your category. Category 2 firms dealing as principal need a base capital of USD 2 million. Category 3A has a lower base figure, though risk-based requirements may raise it.',
        },
        { question: 'Can I own 100% of the company?', answer: 'Yes. ADGM allows full foreign ownership.' },
        {
          question: 'How long does the process take?',
          answer: 'Most brokerage applications take between 6 and 12 months.',
        },
        {
          question: 'Do I need a physical office in ADGM?',
          answer: 'Yes. Licensed firms must have office space within ADGM.',
        },
      ],
    }),
    cta({
      title: 'Build Your Brokerage in Abu Dhabi',
      text: `<p>ADGM gives your brokerage a strong legal foundation and a licence that's respected worldwide. Talk to us about your plans, and we'll guide you from the first meeting with the FSRA to your first live trade.</p>`,
      buttons: [
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
