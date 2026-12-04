'use strict';

const { pageHero, proseSplit, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Dubai Company Formation and DFSA Licence',
  description:
    "Set up your brokerage in the DIFC, one of the world's most respected financial centres, with guidance from company formation through to full DFSA authorisation.",
  shareTitle: 'Dubai Company Formation and DFSA Licence for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'Dubai (DFSA)',
      muted: 'for Forex Brokers',
      title: 'Dubai Company Formation and DFSA Licence',
      lead: "Set up your brokerage in the DIFC, one of the world's most respected financial centres, with guidance from company formation through to full DFSA authorisation.",
      buttons: [
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
        { label: 'Request a Proposal', href: '/pages/contact-us.html' },
      ],
      photos: [
        {
          src: '/images/banners/trading-screens-art.webp',
          alt: 'Illustration of trading charts on dark screens',
          width: 1000,
          height: 1000,
        },
        {
          src: '/images/banners/stock-chart-laptop.webp',
          alt: 'Laptop showing a stock market chart',
          width: 960,
          height: 633,
        },
      ],
    }),
    proseSplit({
      title: 'Why Brokers Are Choosing Dubai',
      text: `<p>Over the past few years, Dubai has become one of the most talked-about places to set up a brokerage. It sits between European, Asian and African time zones and has strong banking connections. Its regulatory framework is also taken seriously by clients, banks and liquidity providers around the world.</p>
<p>At the centre of this is the Dubai International Financial Centre (DIFC), a financial free zone with its own laws, courts and regulator: the Dubai Financial Services Authority (DFSA). A <strong>DFSA licence</strong> tells clients and partners that your brokerage meets high standards for capital, governance and conduct.</p>`,
    }),
    mediaSplit({
      title: 'Benefits of a DIFC Brokerage',
      items: [
        `<strong>A respected regulator.</strong> The DFSA follows international standards, and its licence carries real weight with clients and counterparties.`,
        `<strong>Common-law framework.</strong> The DIFC runs on English-based common law, with its own independent, English-language courts.`,
        '<strong>100% foreign ownership.</strong> You can fully own your DIFC entity without a local partner.',
        `<strong>Tax advantages.</strong> The DIFC offers a competitive tax environment. Speak to a tax adviser about your specific structure.`,
        `<strong>Strategic location.</strong> Easy access to clients across the Middle East, Africa, South Asia and beyond.`,
        `<strong>Banking access.</strong> Strong local and international banking options for corporate and client money accounts.`,
        `<strong>Lifestyle and talent.</strong> Dubai makes it easier to attract experienced finance professionals.`,
      ],
    }),
    cardSteps({
      title: 'DFSA Licence Categories for Brokers',
      eyebrow: 'Highlights',
      intro: `<p>The DFSA places firms in prudential categories based on the activities they carry out. Your category decides your permitted services, capital requirements and level of supervision.</p>`,
      cards: [
        {
          shape: 18,
          title: 'Category 2: Dealing as Principal',
          text: 'For brokers who take the other side of client trades, including market makers. Following recent DFSA rule changes, firms dealing as matched principal also fall into this category. It has the highest capital requirement of the brokerage categories.',
        },
        {
          shape: 19,
          title: 'Category 3A: Dealing as Agent',
          text: 'For brokers who execute client orders as agent and pass them through to the market. The capital requirement is much lower than Category 2.',
        },
        {
          shape: 20,
          title: 'Category 4: Arranging and Advising',
          text: 'For firms that introduce clients or give advice without executing trades themselves. Suitable for some IB and advisory models.',
        },
      ],
      outro: `<p>Base capital is only the starting point. The DFSA also applies expenditure-based and risk-based requirements, so the amount you actually need to hold is often higher. We'll help you work out the right figure for your model.</p>`,
    }),
    proseSplit({
      title: 'Retail or Professional Clients?',
      text: `<p>This decision has a big impact on your setup. Many DIFC firms deal only with Professional Clients, which keeps conduct requirements lighter. Serving retail clients, especially with leveraged forex and CFDs, comes with much stricter rules on client protection, disclosures and suitability.</p>
<p>We'll help you choose the client scope that matches your business plan and budget.</p>`,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/data-center-servers.webp',
        alt: 'Rows of servers in a data centre',
        width: 874,
        height: 576,
      },
      title: 'What the DFSA Expects',
      intro: `<p>To get authorised, you'll need to show the DFSA that your brokerage is properly built and run. That typically includes:</p>`,
      items: [
        'A detailed regulatory business plan',
        'Adequate capital, held in line with DFSA prudential rules',
        'Qualified key individuals, such as a Senior Executive Officer, Finance Officer, Compliance Officer and MLRO',
        'A physical office in the DIFC',
        'Strong AML, KYC and risk management policies',
        'Client money and asset protection arrangements',
        'Proper IT systems, outsourcing controls and cyber security',
      ],
    }),
    cardSteps({
      title: 'Our Dubai Setup Process',
      badge: `<strong>Typical timeline: 6 to 12 months</strong>, depending on your category, the quality of your application and how quickly the DFSA's questions are answered.`,
      cards: [
        {
          title: 'Initial Consultation',
          text: 'We discuss your business model, target clients, services and budget, and confirm whether the DIFC is the right fit.',
        },
        {
          title: 'Structure and Category Planning',
          text: 'We help you choose the right DFSA category and plan your corporate and ownership structure.',
        },
        {
          title: 'Application Preparation',
          text: 'We help prepare your regulatory business plan, policies, procedures, financial projections and application forms.',
        },
        {
          title: 'Submission and Regulator Engagement',
          text: 'Your application goes to the DFSA, and we support you through their questions, meetings and reviews.',
        },
        {
          title: 'In-Principle Approval and Incorporation',
          text: 'Once you receive in-principle approval, your company is incorporated with the DIFC Registrar of Companies, capital is injected and office space is secured.',
        },
        {
          title: 'Final Licence and Launch',
          text: "After final checks, the DFSA grants your licence. We can then help with trading technology, liquidity, CRM and payment setup so you're ready to launch.",
        },
      ],
    }),
    proseSplit({
      title: 'The Technology Side',
      text: `<p>A licence is only half the job. Once you're authorised, you still need a platform your clients can trade on. We can set up MT4 or MT5, liquidity, a forex CRM, payment gateways and FX hosting, so your technology is ready as soon as your licence is.</p>`,
    }),
    proseSplit({
      title: 'DIFC or Onshore UAE?',
      text: `<p>The DIFC isn't the only option in the UAE. Brokers can also be licensed onshore by the federal securities regulator. Each route differs in scope, capital requirements and the clients you can serve. We'll walk you through both before you commit.</p>`,
    }),
    faq({
      items: [
        {
          question: 'Who regulates forex brokers in the DIFC?',
          answer:
            'The Dubai Financial Services Authority (DFSA) regulates all financial services firms operating in the DIFC.',
        },
        {
          question: 'How much capital do I need for a DFSA licence?',
          answer: `It depends on your category. A <strong>DFSA licence</strong> for dealing as principal carries a base capital requirement of USD 2 million, while agency brokerage needs considerably less. Expenditure-based and risk-based requirements can raise the final amount.`,
        },
        {
          question: 'How long does it take to get licensed?',
          answer: 'Most brokerage applications take 6 to 12 months from start to finish.',
        },
        { question: 'Can I own the company 100%?', answer: 'Yes. Foreign investors can fully own a DIFC entity.' },
        {
          question: 'Do I need an office in the DIFC?',
          answer: 'Yes. A physical office in the DIFC is required for licensed firms.',
        },
        {
          question: 'Can I serve retail clients?',
          answer:
            'Yes, but serving retail clients brings much stricter requirements than serving only Professional Clients.',
        },
      ],
    }),
    cta({
      title: 'Start Your Dubai Brokerage the Right Way',
      text: `<p>Setting up in the DIFC takes planning, capital and patience, but the result is a brokerage with real credibility. Talk to us about your plans, and we'll map out the route from first meeting to live trading.</p>`,
      buttons: [
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
