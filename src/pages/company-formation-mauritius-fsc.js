'use strict';

const { pageHero, proseSplit, mediaSplit, photoCards, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Mauritius Company Formation and FSC Licence',
  description:
    "Set up a regulated forex and CFD brokerage in Mauritius, with lower capital requirements, reasonable timelines and a licence that's recognised around the world.",
  shareTitle: 'Mauritius Company Formation and FSC Licence for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'Mauritius (FSC)',
      muted: 'for Forex Brokers',
      title: 'Mauritius Company Formation and FSC Licence',
      lead: "Set up a regulated forex and CFD brokerage in Mauritius, with lower capital requirements, reasonable timelines and a licence that's recognised around the world.",
      buttons: [
        { label: 'Get Started', href: '/pages/contact-us.html' },
        { label: 'Request a Free Assessment', href: '/pages/contact-us.html' },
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
      title: 'Why Mauritius Has Become a Broker Favourite',
      text: `<p>For brokers who want real regulation without the cost and delay of a tier-1 licence, Mauritius often comes out on top. It's an established international financial centre with a stable government, a modern securities law and a regulator that brokers can work with.</p>
<p>That regulator is the Financial Services Commission (FSC). There isn't a separate "forex licence" in Mauritian law. What brokers actually apply for is an <strong>Investment Dealer licence</strong> under the Securities Act 2005, which covers dealing in forex, CFDs, securities and derivatives. Plenty of well-known international brokers hold one, often alongside licences in other jurisdictions.</p>`,
    }),
    mediaSplit({
      title: 'Benefits of a Mauritius Brokerage',
      items: [
        `<strong>Credible regulation.</strong> FSC oversight gives clients, banks and payment providers more confidence than many offshore alternatives.`,
        '<strong>Manageable capital.</strong> Minimum capital is far lower than in the UK, EU or UAE.',
        `<strong>Reasonable timelines.</strong> Applications usually move faster than in tier-1 jurisdictions.`,
        `<strong>Leverage flexibility.</strong> Brokers usually have more room on leverage than in heavily restricted markets.`,
        `<strong>Tax-efficient structure.</strong> Mauritius offers a competitive corporate tax regime and a wide network of tax treaties. Speak with a tax adviser about your specific setup.`,
        `<strong>Time zone advantage.</strong> Positioned between Asia, Africa and Europe, Mauritius makes it easy to serve clients across all three.`,
        `<strong>Bilingual, business-friendly environment.</strong> English and French are both widely used in business and government.`,
      ],
    }),
    photoCards({
      title: 'Investment Dealer Licence Categories',
      intro: `<p>The FSC offers several investment dealer categories. Which one you need depends on how your brokerage will operate.</p>`,
      cards: [
        {
          title: 'Full Service Dealer (Excluding Underwriting)',
          text: 'The most common choice for forex and CFD brokers. It lets you execute client orders, deal on your own account, give advice and manage portfolios.',
          photo: {
            src: '/images/banners/team-meeting.webp',
            alt: 'Business team meeting around a table',
            width: 960,
            height: 633,
          },
        },
        {
          title: 'Full Service Dealer (Including Underwriting)',
          text: 'Covers everything above plus underwriting securities issues. It carries the highest capital requirement and is generally only needed by firms involved in capital markets.',
          photo: { src: '/images/banners/abstract-teal-waves.webp', alt: '', width: 1000, height: 1000 },
        },
        {
          title: 'Broker',
          text: 'Lets you execute orders on behalf of clients and manage their portfolios, but not trade as principal.',
          photo: {
            src: '/images/banners/trading-screens-art.webp',
            alt: 'Illustration of trading charts on dark screens',
            width: 1000,
            height: 1000,
          },
        },
        {
          title: 'Discount Broker',
          text: 'For execution-only brokers that carry out client orders without giving investment advice.',
          photo: {
            src: '/images/banners/stock-chart-laptop.webp',
            alt: 'Laptop showing a stock market chart',
            width: 960,
            height: 633,
          },
        },
      ],
      outro: `<p>We'll help you choose the category that fits your business model. Picking the wrong one can mean reapplying later.</p>`,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/data-center-servers.webp',
        alt: 'Rows of servers in a data centre',
        width: 874,
        height: 576,
      },
      title: 'Key Requirements',
      intro: '<p>To obtain an FSC licence, brokers usually need:</p>',
      items: [
        'A Mauritius-incorporated company, typically structured as a Global Business Company',
        'At least two resident directors',
        'A registered office and local management company',
        'A qualified Compliance Officer and MLRO',
        'A local bank account',
        'Minimum stated capital for your licence category',
        'A detailed business plan with financial projections',
        'AML, KYC, risk management and compliance manuals',
        'Fit and proper documentation for shareholders, directors and key staff',
        'Qualified, experienced individuals to run the investment dealer business',
      ],
      after: `<p>The FSC looks closely at the strength of your team, so experience and qualifications matter as much as paperwork.</p>`,
    }),
    cardSteps({
      title: 'Our Mauritius Setup Process',
      badge: `<strong>Typical timeline: 4 to 8 months</strong>, depending on how complete your application is and how quickly FSC queries are answered.`,
      cards: [
        {
          title: 'Consultation',
          text: 'We discuss your business model, target markets and budget, and recommend the right licence category.',
        },
        {
          title: 'Company Incorporation',
          text: 'We help incorporate your Mauritius company and set up the corporate structure.',
        },
        {
          title: 'Local Substance',
          text: 'We help you arrange resident directors, a registered office, a management company and local banking.',
        },
        {
          title: 'Application Preparation',
          text: 'We help prepare your business plan, compliance manuals, policies, projections and application forms.',
        },
        {
          title: 'FSC Submission and Follow-Up',
          text: 'Your application goes to the FSC, and we support you through any questions or requests for more information.',
        },
        {
          title: 'Licence Approval',
          text: "Once approved, you're ready to start onboarding clients under FSC regulation.",
        },
      ],
    }),
    proseSplit({
      title: 'From Licence to Launch',
      text: `<p>Getting licensed is a big milestone, but you still need a brokerage that works. We can set up your MT4 or MT5 platform, liquidity, forex CRM, payment gateways and hosting while your application is under review, so you're ready to trade as soon as approval comes through.</p>`,
    }),
    proseSplit({
      title: 'Who Mauritius Suits Best',
      text: `<ul><li><strong>New brokers</strong> who want credible regulation on a sensible budget</li><li><strong>Offshore brokers</strong> looking to upgrade to a more respected licence</li><li><strong>Brokers targeting Africa, Asia or the Middle East</strong></li><li><strong>Established brokers</strong> adding a second entity for international clients</li><li><strong>Prop firms and fintechs</strong> moving into regulated brokerage</li></ul>`,
      tinted: true,
    }),
    faq({
      items: [
        {
          question: 'Does Mauritius issue a forex licence?',
          answer: `Not under that name. Forex and CFD brokers apply for an <strong>Investment Dealer licence</strong> from the FSC, which covers forex and other financial instruments.`,
        },
        {
          question: 'Which category do most forex brokers choose?',
          answer:
            'Most choose Full Service Dealer (excluding underwriting), since it allows dealing as principal and agent.',
        },
        {
          question: 'How much capital do I need?',
          answer:
            "It depends on the category. Mauritius has far lower capital requirements than tier-1 jurisdictions. We'll confirm the current figure for your category during your assessment.",
        },
        {
          question: 'Do I need local directors?',
          answer:
            "Yes. You'll need at least two resident directors, along with a local registered office and management company.",
        },
        { question: 'How long does it take to get licensed?', answer: 'Most applications take 4 to 8 months.' },
        {
          question: 'Can I serve clients worldwide?',
          answer:
            'You can serve international clients, but you still need to respect the local rules in each country you market to. Some countries restrict offshore brokers.',
        },
      ],
    }),
    cta({
      title: 'Start Your Mauritius Brokerage',
      text: `<p>Mauritius offers a rare balance of credibility, cost and speed. Talk to us about your plans, and we'll take you from incorporation to an FSC-licensed brokerage ready for clients.</p>`,
      buttons: [
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
