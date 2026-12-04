'use strict';

const { pageHero, proseSplit, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Cyprus Company Formation and CySEC Licence',
  description:
    'Set up an EU-regulated brokerage in Cyprus and passport your services across the European Economic Area, with support from incorporation to full CySEC authorisation.',
  shareTitle: 'Cyprus Company Formation and CySEC Licence for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'Cyprus (CySEC)',
      muted: 'for Forex Brokers',
      title: 'Cyprus Company Formation and CySEC Licence',
      lead: 'Set up an EU-regulated brokerage in Cyprus and passport your services across the European Economic Area, with support from incorporation to full CySEC authorisation.',
      buttons: [
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
        { label: 'Request a Proposal', href: '/pages/contact-us.html' },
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
      title: "Europe's Home for Forex and CFD Brokers",
      text: `<p>Walk through Limassol's business district and you'll pass the offices of dozens of well-known forex and CFD brands. That isn't a coincidence. For years, Cyprus has been the EU's most popular base for retail brokers, thanks to a regulator that understands the industry, an experienced local talent pool and access to the entire European market.</p>
<p>Brokers here apply for a Cyprus Investment Firm (CIF) licence, issued by the Cyprus Securities and Exchange Commission. A <strong>CySEC licence</strong> is a full MiFID II authorisation. Once you're approved, you can offer your services across the EEA through passporting, without a separate licence in each country.</p>`,
    }),
    mediaSplit({
      title: 'Why Brokers Choose Cyprus',
      items: [
        `<strong>EU passporting.</strong> One licence gives you access to clients across the European Economic Area.`,
        `<strong>Industry experience.</strong> CySEC has supervised forex and CFD brokers for years and knows how they operate.`,
        `<strong>Talent and services.</strong> Compliance officers, dealers, back-office staff, lawyers and auditors who know the industry are easy to find locally.`,
        `<strong>Investor confidence.</strong> EU regulation and the Investor Compensation Fund give clients real reassurance.`,
        `<strong>Competitive tax regime.</strong> Cyprus offers one of the lower corporate tax rates in the EU. Speak with a tax adviser about your structure.`,
        `<strong>English-friendly.</strong> Applications and day-to-day business are routinely handled in English.`,
      ],
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/city-skyline.webp',
        alt: 'City skyline with a business district',
        width: 666,
        height: 666,
      },
      title: 'Capital Requirements',
      intro: '<p>Under the EU investment firm rules, your initial capital depends on the services you provide:</p>',
      items: [
        `<strong>€75,000</strong> for firms that don't hold client money or deal on own account, such as advisers or order transmitters`,
        `<strong>€150,000</strong> for firms that hold client money or assets, typical of STP or agency brokers`,
        '<strong>€750,000</strong> for firms dealing on own account, including market makers',
      ],
      after: `<p>Initial capital is the minimum to get licensed. After that, you must hold the higher of your permanent minimum, your fixed overheads requirement and your K-factor requirement. We'll help you build a realistic capital plan.</p>`,
    }),
    proseSplit({
      title: 'Rules for Retail Clients',
      text: `<p>Cyprus follows the EU's product rules for retail CFDs, which include:</p>
<ul><li>Leverage limits starting at 30:1 on major currency pairs and falling for more volatile assets</li><li>Margin close-out protection for client accounts</li><li>Negative balance protection</li><li>Standard risk warnings showing the share of retail accounts that lose money</li><li>Restrictions on bonuses and trading incentives</li></ul>
<p>Many brokers serve professional clients or use a separate non-EU entity for international clients alongside their CIF.</p>`,
      tinted: true,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/office-desk-computer.webp',
        alt: 'Person working at a desktop computer',
        width: 1500,
        height: 1000,
      },
      title: 'What CySEC Expects',
      items: [
        'A Cyprus-incorporated company with a real office in Cyprus',
        'Qualified directors, including independent non-executives',
        'Key function holders for compliance, risk management, AML, internal audit and dealing',
        'A detailed business plan and financial projections',
        'Client money safeguards and best execution policies',
        'AML, KYC, conflicts of interest and complaints procedures',
        'IT systems and operational resilience arrangements that meet EU digital resilience rules',
      ],
    }),
    cardSteps({
      title: 'Our Cyprus Setup Process',
      badge: `<strong>Typical timeline: 9 to 15 months</strong> from preparation to authorisation, depending on your licence scope.`,
      cards: [
        { title: 'Feasibility Review', text: 'We look at your business model, budget, team and target markets.' },
        { title: 'Company Formation', text: 'Your Cyprus company is incorporated and your structure is set up.' },
        { title: 'Team and Office', text: 'We help you plan your board, key function holders and local office.' },
        {
          title: 'Application Preparation',
          text: 'We help prepare your business plan, policies, manuals and projections.',
        },
        {
          title: 'CySEC Review',
          text: "Your application is submitted, and we support you through CySEC's questions and meetings.",
        },
        {
          title: 'Authorisation and Launch',
          text: "Once you're approved, we help set up your trading technology, liquidity, CRM and payments.",
        },
      ],
    }),
    faq({
      items: [
        {
          question: 'What licence do forex brokers need in Cyprus?',
          answer: `Brokers need a CIF authorisation, commonly called a <strong>CySEC licence</strong>, with the investment services that match their business model.`,
        },
        {
          question: 'How much capital do I need?',
          answer: 'Between €75,000 and €750,000, depending on your services. Market makers need €750,000.',
        },
        {
          question: 'Can I serve clients across Europe?',
          answer: 'Yes. Once authorised, you can passport your services to other EEA countries.',
        },
        {
          question: 'Do I need staff in Cyprus?',
          answer: 'Yes. CySEC expects a real local presence, with key staff and an office in Cyprus.',
        },
        {
          question: 'Can I offer high leverage?',
          answer: 'Not to retail clients. EU leverage limits apply, starting at 30:1 on major pairs.',
        },
        { question: 'How long does it take?', answer: 'Most applications take 9 to 15 months from start to finish.' },
      ],
    }),
    cta({
      title: 'Build Your European Brokerage',
      text: `<p>A CySEC licence gives you access to one of the world's largest trading markets and the credibility of EU regulation. Talk to us about your plans, and we'll guide you from incorporation to authorisation.</p>`,
      buttons: [
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
