'use strict';

const { pageHero, proseSplit, cardGrid, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Brokerage Advisory and Consultation | mt5whitelabel.net',
  description:
    'Practical advice from people who work in the industry, covering licensing, business models, technology, liquidity, risk and growth.',
  shareTitle: 'Forex Brokerage Advisory and Consultation Services',
  sections: [
    pageHero({
      eyebrow: 'Advisory & Consultation',
      title: 'Forex Brokerage Advisory and Consultation Services',
      lead: 'Practical advice from people who work in the industry, covering licensing, business models, technology, liquidity, risk and growth.',
      buttons: [
        { label: 'Book a Strategy Call', href: '/pages/contact-us.html' },
        { label: 'Talk to an Adviser', href: '/pages/contact-us.html' },
      ],
      photos: [
        {
          src: '/images/banners/stock-chart-laptop.webp',
          alt: 'Laptop showing a stock market chart',
          width: 960,
          height: 633,
        },
        {
          src: '/images/banners/data-center-servers.webp',
          alt: 'Rows of servers in a data centre',
          width: 874,
          height: 576,
        },
      ],
    }),
    proseSplit({
      title: 'Good Decisions Early Save You a Lot Later',
      text: `<p>Starting or growing a brokerage means making big decisions fast. Which jurisdiction? A-book or B-book? White label or grey label? Which payment providers will actually approve you? Get these wrong and you can lose months and a lot of money.</p>
<p>Our <strong>forex brokerage consulting</strong> gives you clear, practical answers based on how the industry really works. Whether you're at the idea stage or running a brokerage that needs a fresh direction, we help you think it through and make decisions you won't regret.</p>`,
    }),
    cardGrid({
      title: 'Areas We Advise On',
      cards: [
        {
          shape: 3,
          title: 'Market Entry Strategy',
          text: 'Target regions, client segments, competitor landscape and realistic growth plans.',
        },
        {
          shape: 4,
          title: 'Jurisdiction and Licensing',
          text: 'Comparing regulators by cost, credibility, timeline and fit with your business model.',
        },
        {
          shape: 5,
          title: 'Business Model Design',
          text: 'A-book, B-book or hybrid execution, retail or professional clients, IB-led or direct acquisition.',
        },
        {
          shape: 6,
          title: 'Technology Selection',
          text: "MT4, MT5 or alternative platforms, white label vs grey label, CRM, trader's room and mobile apps.",
        },
        {
          shape: 7,
          title: 'Liquidity and Risk',
          text: 'Choosing LPs, setting up bridges, building risk rules and managing exposure.',
        },
        {
          shape: 8,
          title: 'Payments and Banking',
          text: "Finding forex-friendly PSPs and banks, and building a payment setup that doesn't break when one provider drops you.",
        },
        {
          shape: 9,
          title: 'Compliance Frameworks',
          text: 'AML/KYC, client onboarding, marketing rules and ongoing regulatory obligations.',
        },
        {
          shape: 10,
          title: 'Financial Planning',
          text: 'Startup budgets, capital requirements, cost structures and revenue projections.',
        },
        {
          shape: 11,
          title: 'Growth and Marketing',
          text: 'IB programmes, affiliate models, retention strategies and expansion into new markets.',
        },
      ],
    }),
    mediaSplit({
      title: 'Who We Work With',
      items: [
        '<strong>Founders</strong> planning a new brokerage and wanting to avoid costly early mistakes',
        '<strong>IBs and affiliates</strong> moving into running their own brokerage',
        '<strong>Existing brokers</strong> facing growth problems, high costs or regulatory changes',
        '<strong>Prop trading firms</strong> setting up or restructuring their operations',
        '<strong>Investors</strong> doing due diligence on a brokerage acquisition or investment',
        '<strong>Fintech companies</strong> adding trading to an existing product',
      ],
    }),
    cardSteps({
      title: 'How We Work',
      eyebrow: 'Highlights',
      cards: [
        {
          shape: 12,
          title: 'One-Off Strategy Sessions',
          text: 'Focused calls to work through a specific question, such as which jurisdiction to choose or whether to switch platforms.',
        },
        {
          shape: 13,
          title: 'Project-Based Advisory',
          text: 'Defined projects with clear outcomes, like a full launch plan, a feasibility study or a payment strategy review.',
        },
        {
          shape: 14,
          title: 'Ongoing Advisory Retainer',
          text: 'Regular access to our team for brokers who want an experienced sounding board as they grow.',
        },
      ],
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/mobile-trading-app.webp',
        alt: 'Smartphone showing a finance app',
        width: 641,
        height: 641,
      },
      title: 'What You Get',
      items: [
        'Clear, written recommendations, not vague theory',
        'Realistic costs and timelines',
        'Introductions to trusted partners where useful',
        'An honest view of risks and trade-offs',
        'A practical action plan you can follow',
      ],
    }),
    cardSteps({
      title: 'Our Process',
      cards: [
        { title: 'Discovery', text: 'We learn about your business, goals, challenges and budget.' },
        { title: 'Analysis', text: 'We review your options, look at the numbers and identify risks.' },
        { title: 'Recommendations', text: 'You receive clear advice and a step-by-step action plan.' },
        {
          title: 'Implementation Support',
          text: 'If you want, we help you carry out the plan, from licensing to technology and launch.',
        },
      ],
      cols: 4,
    }),
    proseSplit({
      title: 'Why Brokers Trust Our Advice',
      text: `<ul><li><strong>Industry focus.</strong> We work only with forex, CFD and trading businesses.</li><li><strong>Hands-on experience.</strong> Our advice comes from real setups, not textbooks.</li><li><strong>Independent view.</strong> We recommend what fits you, even when it isn't the most expensive option.</li><li><strong>End-to-end capability.</strong> If you need help putting advice into action, we can do that too.</li></ul>`,
      tinted: true,
    }),
    faq({
      items: [
        {
          question: 'What does forex brokerage consulting cover?',
          answer: `<strong>Forex brokerage consulting</strong> covers strategy, licensing, business models, technology, liquidity, payments, compliance and growth for brokers at every stage.`,
        },
        {
          question: 'Is consulting only for new brokers?',
          answer:
            'No. We also work with established brokers that want to grow, cut costs, restructure or enter new markets.',
        },
        {
          question: 'Can you help me choose a jurisdiction?',
          answer: "Yes. That's one of the most common questions we help with.",
        },
        {
          question: 'Do you offer one-off calls?',
          answer: 'Yes. You can book a single strategy session or a longer advisory engagement.',
        },
        { question: 'Is your advice confidential?', answer: 'Yes. Everything you share with us is kept confidential.' },
        {
          question: 'How much does it cost?',
          answer:
            'It depends on the scope. Strategy sessions, projects and retainers are priced differently. Contact us for details.',
        },
      ],
    }),
    cta({
      title: 'Get Advice That Moves Your Brokerage Forward',
      text: `<p>The right guidance at the right time can save you months and a lot of money. Book a call, and let's work through your next move together.</p>`,
      buttons: [
        { label: 'Book a Strategy Call', href: '/pages/contact-us.html' },
        { label: 'Contact Us', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
