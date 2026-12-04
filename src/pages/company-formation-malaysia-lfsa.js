'use strict';

const { pageHero, proseSplit, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Labuan Company Formation and Money Broking Licence',
  description:
    "Set up a regulated forex and CFD brokerage in Labuan, Malaysia's international business and financial centre, under the supervision of the Labuan Financial Services…",
  shareTitle: 'Malaysia Company Formation and Labuan FSA Money Broking Licence',
  sections: [
    pageHero({
      eyebrow: 'Malaysia (LFSA)',
      title: 'Malaysia Company Formation and Labuan FSA Money Broking Licence',
      lead: "Set up a regulated forex and CFD brokerage in Labuan, Malaysia's international business and financial centre, under the supervision of the Labuan Financial Services Authority.",
      buttons: [
        { label: 'Start Your Application', href: '/pages/contact-us.html' },
        { label: 'Book a Free Consultation', href: '/pages/contact-us.html' },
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
      title: 'A Regulated Base in the Heart of Asia',
      text: `<p>If your target clients are in Asia, it makes sense to look at a licence from Asia. Labuan, an island territory off the coast of Malaysian Borneo, is home to the Labuan International Business and Financial Centre (Labuan IBFC). It has built a solid reputation as a regulated base for international financial businesses.</p>
<p>Forex and CFD brokers here apply for a <strong>Labuan money broking licence</strong>, issued by the Labuan Financial Services Authority (Labuan FSA). It sits in the middle ground: more credible than many offshore options, far more affordable than tier-1 regulators, and backed by a government regulator in one of Southeast Asia's major economies.</p>`,
    }),
    mediaSplit({
      title: 'Why Brokers Choose Labuan',
      items: [
        `<strong>Government-backed regulation.</strong> Labuan FSA is a statutory body under the Malaysian government.`,
        `<strong>Strong fit for Asian markets.</strong> Same time zone as major Asian trading centres, with easy access to clients across the region.`,
        `<strong>Reasonable capital requirements.</strong> Much lower than Singapore, Hong Kong, Australia or the UK.`,
        `<strong>Clear, updated rules.</strong> Labuan FSA has refreshed its money broking guidelines in recent years, giving brokers clearer direction on permitted activities.`,
        `<strong>Tax-efficient structure.</strong> Labuan companies carrying out trading activities benefit from a competitive tax regime, subject to substance rules. Confirm the details with a tax adviser.`,
        `<strong>Marketing office flexibility.</strong> Licensed money brokers can set up marketing offices outside Labuan, subject to Labuan FSA guidelines.`,
        '<strong>English-speaking business environment</strong> with a common-law legal system.',
      ],
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/team-meeting.webp',
        alt: 'Business team meeting around a table',
        width: 960,
        height: 633,
      },
      title: 'What the Licence Covers',
      intro: `<p>A Labuan money broking licence allows a company to act as an intermediary in foreign exchange and related financial markets. Depending on your approved scope, that can include:</p>`,
      items: [
        'Forex and CFD brokerage for international clients',
        'Agency (STP) or principal (market maker) execution',
        'Online trading through MT4, MT5 or your own platform',
      ],
      after: `<p>Labuan FSA has also introduced specific guidelines for digital money broking platforms, covering risk management, platform controls and client protection. Your setup will need to meet these from the start.</p>`,
    }),
    proseSplit({
      title: 'Key Requirements',
      text: `<p>To apply for a money broking licence, you'll typically need:</p>
<ul><li>A Labuan company incorporated through a licensed Labuan trust company</li><li>Minimum paid-up capital, unimpaired by losses at all times</li><li>A physical office in Labuan and a principal officer</li><li>Directors, controllers and principal officer who meet Labuan FSA's fit and proper requirements</li><li>A detailed business plan with financial projections</li><li>AML/CFT, KYC and risk management frameworks</li><li>Client money safeguards and clear disclosures, including the roles of introducing brokers and referral partners</li><li>Proper systems and controls for your trading platform</li><li>Annual audited accounts and regular regulatory reporting</li></ul>`,
      tinted: true,
    }),
    mediaSplit({
      photo: { src: '/images/banners/abstract-teal-waves.webp', alt: '', width: 1000, height: 1000 },
      title: 'Things to Know Before You Apply',
      items: [
        `<strong>Not for Malaysian residents by default.</strong> Labuan money brokers face restrictions on dealing with Malaysian residents and in ringgit. They're set up mainly for international business.`,
        `<strong>Ongoing compliance matters.</strong> Labuan FSA actively enforces its rules and has revoked licences for missed reporting and other failures.`,
        `<strong>Substance is required.</strong> You'll need a real office and the right people in place, not just a registered address.`,
      ],
      after: "<p>We'll make sure you understand these points clearly before you commit.</p>",
    }),
    cardSteps({
      title: 'Our Labuan Setup Process',
      badge: `<strong>Typical timeline: 3 to 6 months</strong>, depending on how complete your application is and how quickly Labuan FSA queries are answered.`,
      cards: [
        {
          title: 'Consultation',
          text: 'We discuss your business model, target markets and budget, and confirm Labuan is the right fit.',
        },
        {
          title: 'Company Incorporation',
          text: 'Your Labuan company is incorporated through a licensed trust company.',
        },
        {
          title: 'Application Preparation',
          text: 'We help prepare your business plan, compliance manuals, policies, projections and the Labuan FSA application forms.',
        },
        {
          title: 'Office and Personnel',
          text: 'We help you arrange office space in Labuan and identify a suitable principal officer.',
        },
        {
          title: 'Submission and Review',
          text: 'Your application goes to Labuan FSA, and we support you through their questions and review.',
        },
        {
          title: 'Capital and Licence Issue',
          text: "Once you're approved, capital is deposited and your licence is issued.",
        },
        {
          title: 'Technology and Launch',
          text: "We help set up your MT4 or MT5 platform, liquidity, forex CRM and payment solutions so you're ready to trade.",
        },
      ],
    }),
    proseSplit({
      title: 'Who It Suits',
      text: `<ul><li><strong>Brokers targeting Asian markets</strong> such as Southeast Asia, East Asia and South Asia</li><li><strong>Brokers upgrading from offshore</strong> to a more credible regulated base</li><li><strong>International groups</strong> adding an Asian entity to their structure</li><li><strong>Multi-asset platforms</strong> that need a regulated home for forex and CFD services</li><li><strong>Brokers who want a balance</strong> of credibility, cost and time to market</li></ul>`,
      tinted: true,
    }),
    faq({
      items: [
        {
          question: 'What licence do forex brokers need in Labuan?',
          answer: `Forex and CFD brokers need a <strong>Labuan money broking licence</strong> issued by the Labuan Financial Services Authority.`,
        },
        {
          question: 'How much capital is required?',
          answer:
            "Labuan FSA's guidelines require a minimum paid-up capital that must be maintained at all times. The current figure is set in RM, and we'll confirm the exact requirement for your business during your consultation.",
        },
        {
          question: 'Can I serve clients in Malaysia?',
          answer:
            'Labuan money brokers face restrictions on dealing with Malaysian residents and in ringgit. The licence is mainly intended for international clients.',
        },
        {
          question: 'Do I need an office in Labuan?',
          answer: "Yes. You'll need a physical office and a principal officer in Labuan.",
        },
        {
          question: 'Can I open a marketing office elsewhere?',
          answer:
            "Yes. Labuan money brokers may set up marketing offices outside Labuan, following Labuan FSA's guidelines.",
        },
        {
          question: 'How long does licensing take?',
          answer: 'Most applications take 3 to 6 months from submission to approval.',
        },
      ],
    }),
    cta({
      title: 'Build Your Brokerage in Asia',
      text: `<p>Labuan gives you a regulated, cost-effective base close to some of the world's fastest-growing trading markets. Talk to us about your plans, and we'll guide you from incorporation to a licensed brokerage ready for clients.</p>`,
      buttons: [
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
