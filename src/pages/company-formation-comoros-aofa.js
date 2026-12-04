'use strict';

const { pageHero, proseSplit, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Comoros Company Formation and AOFA Licence',
  description:
    'Set up an international brokerage company in Anjouan, Comoros, with a fast application, low costs and a licence issued by the Anjouan Offshore Finance Authority.',
  shareTitle: 'Comoros Company Formation and AOFA Brokerage Licence',
  sections: [
    pageHero({
      eyebrow: 'Comoros (AOFA)',
      title: 'Comoros Company Formation and AOFA Brokerage Licence',
      lead: 'Set up an international brokerage company in Anjouan, Comoros, with a fast application, low costs and a licence issued by the Anjouan Offshore Finance Authority.',
      buttons: [
        { label: 'Start Your Setup', href: '/pages/contact-us.html' },
        { label: 'Get a Free Consultation', href: '/pages/contact-us.html' },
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
      title: 'A Quick, Low-Cost Starting Point',
      text: `<p>Some brokers need a full tier-1 licence from day one. Many others need something simpler: a properly structured company, a licence document from a local authority, and a way to start serving international clients without spending a year and a large budget on regulation.</p>
<p>For brokers in that second group, Anjouan is often on the shortlist. Anjouan is one of the autonomous islands of the Union of the Comoros, and its financial services authority, the Anjouan Offshore Finance Authority (AOFA), issues an <strong>Anjouan brokerage licence</strong>, also called the Anjouan FX Dealer licence or International Brokerage licence. Setup is fast, the cost is low and the ongoing requirements are light.</p>`,
    }),
    mediaSplit({
      title: 'What the Licence Covers',
      intro: '<p>Depending on how your licence is structured, it can cover activities such as:</p>',
      items: [
        'Forex and CFD brokerage',
        'Dealing and market making',
        'Introducing broker activity',
        'Portfolio and asset management',
        'Prop trading operations',
      ],
      after: `<p>We'll help you define the right scope for your business so the licence matches what you actually plan to do.</p>`,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/trading-screens-art.webp',
        alt: 'Illustration of trading charts on dark screens',
        width: 1000,
        height: 1000,
      },
      title: 'Why Brokers Consider Anjouan',
      items: [
        '<strong>Fast turnaround.</strong> Applications are usually processed within weeks, not months.',
        '<strong>Low setup costs.</strong> Far cheaper than Mauritius, Seychelles or any tier-1 jurisdiction.',
        `<strong>Minimal local requirements.</strong> No requirement for a physical office or local staff in most cases.`,
        `<strong>Tax-efficient structure.</strong> International companies benefit from a very light tax regime. Confirm your position with a tax adviser.`,
        '<strong>Full foreign ownership.</strong> No local shareholders needed.',
        `<strong>Annual renewal.</strong> The licence is renewed each year, which keeps ongoing obligations simple.`,
      ],
    }),
    proseSplit({
      title: 'An Honest Look at the Limitations',
      text: `<p>Anjouan is an entry-level option, and it's important to go in with clear expectations:</p>
<ul><li><strong>Lower credibility.</strong> An AOFA licence doesn't carry the same weight as licences from the FSC Mauritius, FSA Seychelles or tier-1 regulators. Clients, banks and partners will see the difference.</li><li><strong>Banking and PSP challenges.</strong> Many banks and payment providers won't work with Anjouan-licensed entities, so payment setup often needs creative structuring.</li><li><strong>Questions over the regulator's status.</strong> Some industry observers question AOFA's standing within the wider Comoros framework. That uncertainty is worth weighing.</li><li><strong>Marketing limits.</strong> Many countries prohibit offshore brokers from targeting their residents.</li></ul>
<p>For these reasons, many brokers use Anjouan as a temporary or stepping-stone entity while working toward a stronger licence elsewhere. We'll tell you plainly whether it fits your plans.</p>`,
      tinted: true,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/stock-chart-laptop.webp',
        alt: 'Laptop showing a stock market chart',
        width: 960,
        height: 633,
      },
      title: 'Requirements',
      intro: "<p>To get an Anjouan brokerage licence, you'll typically need:</p>",
      items: [
        'A company incorporated in Anjouan',
        'Stated authorised capital in your company documents',
        'A registered agent',
        'KYC documents for directors, shareholders and beneficial owners',
        'A business plan describing your services and operations',
        'AML and KYC policies',
        'Proof of good standing and professional references for key individuals',
        'Payment of government and licence fees',
      ],
    }),
    cardSteps({
      title: 'Our Setup Process',
      badge: '<strong>Typical timeline: 3 to 8 weeks</strong> from complete application to licence.',
      cards: [
        {
          title: 'Suitability Review',
          text: 'We look at your business model, budget and target markets, and give you an honest view on whether Anjouan is the right fit.',
        },
        { title: 'Company Incorporation', text: 'Your company is incorporated in Anjouan through a registered agent.' },
        {
          title: 'Application Preparation',
          text: 'We help prepare your business plan, AML policies, KYC documents and application forms.',
        },
        { title: 'Submission to AOFA', text: 'Your application is submitted, and we handle any follow-up questions.' },
        { title: 'Licence Issued', text: 'Once approved, your licence is issued and renewed annually.' },
        {
          title: 'Banking, Payments and Technology',
          text: 'We help with payment solutions, corporate banking options, and your MT4 or MT5 platform, liquidity and CRM.',
        },
      ],
    }),
    proseSplit({
      title: 'Who It Suits',
      text: `<ul><li><strong>Start-up brokers</strong> testing the market on a tight budget</li><li><strong>Prop trading firms</strong> that need a licensed entity quickly</li><li><strong>Introducing brokers</strong> moving into their own operation</li><li><strong>Brokers awaiting a stronger licence</strong> who want to operate in the meantime</li><li><strong>Groups adding a low-cost international entity</strong> to an existing structure</li></ul>`,
      tinted: true,
    }),
    proseSplit({
      title: 'Planning Your Next Step',
      text: `<p>If you start in Anjouan, it's smart to plan your upgrade from day one. Many brokers move on to Mauritius, Seychelles or a tier-1 jurisdiction as their client base grows. We can help you map out that path and set up your technology so it moves with you, instead of having to rebuild it.</p>`,
    }),
    faq({
      items: [
        {
          question: 'Who issues the Anjouan brokerage licence?',
          answer: `The <strong>Anjouan brokerage licence</strong> is issued by the Anjouan Offshore Finance Authority (AOFA), the financial authority of Anjouan in the Union of the Comoros.`,
        },
        { question: 'How long does it take?', answer: 'Most applications are completed within 3 to 8 weeks.' },
        {
          question: 'Is there a minimum capital requirement?',
          answer:
            "Authorised capital must be stated in your company documents. The exact figure depends on your licence scope, and we'll confirm it during your review.",
        },
        {
          question: 'Do I need an office or staff in Anjouan?',
          answer: 'Generally no. Most brokers operate remotely through a registered agent.',
        },
        {
          question: 'Will banks and PSPs work with my company?',
          answer:
            "Some will, but options are more limited than with stronger licences. We'll guide you toward payment solutions that suit your setup.",
        },
        {
          question: 'Is an Anjouan licence enough for the long term?',
          answer:
            "For most brokers, it's a starting point rather than a final destination. As you grow, a stronger licence will help with credibility, banking and client trust.",
        },
      ],
    }),
    cta({
      title: 'Start Your Brokerage the Smart Way',
      text: `<p>Anjouan can get your brokerage running quickly and affordably, as long as you go in with clear eyes and a plan for what comes next. Talk to us, and we'll help you set up the right structure for where you are now and where you want to go.</p>`,
      buttons: [
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
