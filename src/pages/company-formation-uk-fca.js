'use strict';

const { pageHero, proseSplit, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'UK Company Formation and FCA Authorisation',
  description:
    "Build a brokerage regulated by one of the world's most respected financial authorities, with support from company setup through to full FCA authorisation.",
  shareTitle: 'UK Company Formation and FCA Authorisation for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'UK (FCA)',
      muted: 'for Forex Brokers',
      title: 'UK Company Formation and FCA Authorisation',
      lead: "Build a brokerage regulated by one of the world's most respected financial authorities, with support from company setup through to full FCA authorisation.",
      buttons: [
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
        { label: 'Request a Proposal', href: '/pages/contact-us.html' },
      ],
      photos: [
        { src: '/images/banners/abstract-teal-waves.webp', alt: '', width: 1000, height: 1000 },
        {
          src: '/images/banners/trading-screens-art.webp',
          alt: 'Illustration of trading charts on dark screens',
          width: 1000,
          height: 1000,
        },
      ],
    }),
    proseSplit({
      title: 'The Gold Standard in Financial Regulation',
      text: `<p>Few licences carry as much weight as one from the UK Financial Conduct Authority. London has been at the centre of global FX trading for decades, and the FCA's name on your website tells clients, banks and liquidity providers that your brokerage meets some of the highest standards in the industry.</p>
<p><strong>FCA authorisation</strong> isn't quick or cheap, and it isn't meant to be. The FCA expects real capital, experienced people, strong systems and a genuine commitment to treating clients fairly. For brokers who can meet that bar, it opens doors that offshore licences simply can't.</p>`,
    }),
    mediaSplit({
      title: 'Why Brokers Choose the UK',
      items: [
        '<strong>World-class credibility.</strong> An FCA licence is recognised and trusted around the globe.',
        `<strong>Access to top-tier partners.</strong> Banks, prime brokers and tier-1 liquidity providers are far more willing to work with FCA-regulated firms.`,
        `<strong>The world's biggest FX hub.</strong> London handles a large share of global currency trading, with liquidity, talent and infrastructure close at hand.`,
        `<strong>Client confidence.</strong> Traders feel safer depositing with an FCA-regulated broker, which helps conversion and retention.`,
        `<strong>Client protections.</strong> Eligible clients may be covered by the Financial Services Compensation Scheme (FSCS), which adds another layer of trust.`,
        `<strong>A strong base for growth.</strong> Many global brokers use their UK entity as the foundation for expansion elsewhere.`,
      ],
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/stock-chart-laptop.webp',
        alt: 'Laptop showing a stock market chart',
        width: 960,
        height: 633,
      },
      title: 'Capital Requirements',
      intro: `<p>UK investment firms fall under the Investment Firms Prudential Regime, set out in the FCA's MIFIDPRU rules. Your permanent minimum capital requirement depends on your permissions:</p>`,
      items: [
        "<strong>£75,000</strong> for firms with limited permissions that don't hold client money",
        '<strong>£150,000</strong> for firms that hold client money or assets',
        '<strong>£750,000</strong> for firms dealing on own account, which includes matched principal brokers',
      ],
      after: `<p>Most CFD and forex brokers fall into the £750,000 category. That's only the minimum, though. You must hold the higher of this figure, your fixed overheads requirement and, for larger firms, your K-factor requirement, plus enough liquidity to cover your obligations. We'll help you work out a realistic capital plan.</p>`,
    }),
    proseSplit({
      title: 'Rules for Retail CFD Brokers',
      text: `<p>If you plan to serve retail clients, the FCA applies strict product rules to CFDs, including:</p>
<ul><li>Leverage limits that vary by asset class, from 30:1 on major currency pairs down to lower limits on more volatile instruments</li><li>Margin close-out rules that protect clients' accounts</li><li>Negative balance protection, so clients can't lose more than they deposited</li><li>Standardised risk warnings showing the percentage of retail accounts that lose money</li><li>A ban on most trading incentives and bonuses</li></ul>
<p>On top of this, the FCA's Consumer Duty requires firms to show they deliver good outcomes for retail clients across products, pricing, communication and support.</p>`,
      tinted: true,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/data-center-servers.webp',
        alt: 'Rows of servers in a data centre',
        width: 874,
        height: 576,
      },
      title: 'What the FCA Expects',
      intro: `<p>To get authorised, you'll need to show the FCA that your firm is ready to operate safely from day one. That typically means:</p>`,
      items: [
        'A UK-incorporated company with a real presence in the UK',
        'A detailed regulatory business plan and financial projections',
        'Adequate capital and liquidity, with your own risk assessment process',
        'Senior managers approved under the Senior Managers and Certification Regime (SM&amp;CR)',
        'Qualified compliance, risk, finance and MLRO functions',
        "Client money arrangements that meet the FCA's CASS rules",
        'Strong AML, KYC, best execution and conflicts of interest policies',
        'Robust IT, cyber security and operational resilience arrangements',
        "A clear plan for how you'll meet Consumer Duty standards",
      ],
    }),
    cardSteps({
      title: 'Our UK Setup Process',
      badge: `<strong>Typical timeline:</strong> The FCA aims to decide on complete applications within 6 months, and incomplete ones within 12 months. In practice, preparation plus review often takes 12 months or more.`,
      cards: [
        {
          title: 'Feasibility Review',
          text: 'We assess your business model, budget, team and target clients to confirm the UK is a realistic option.',
        },
        {
          title: 'Company Formation',
          text: 'We help incorporate your UK company and set up the right group and ownership structure.',
        },
        {
          title: 'Team and Governance',
          text: 'We help you plan your senior management team, board structure and key control functions.',
        },
        {
          title: 'Application Preparation',
          text: 'We help build your regulatory business plan, policies, procedures, financial projections and risk assessments.',
        },
        {
          title: 'FCA Submission and Engagement',
          text: 'Your application goes to the FCA, and we support you through their questions, interviews and requests for more information.',
        },
        {
          title: 'Authorisation and Launch',
          text: "Once you're authorised, we help you get your trading technology, liquidity, CRM and payments ready to go live.",
        },
      ],
    }),
    proseSplit({
      title: 'Getting Your Technology FCA-Ready',
      text: `<p>The FCA looks closely at your systems, not just your paperwork. We can set up your MT4 or MT5 platform, liquidity, forex CRM, payment gateways and hosting with regulatory requirements in mind, including transaction reporting, best execution monitoring and client money controls.</p>`,
    }),
    proseSplit({
      title: 'Who the UK Suits',
      text: `<ul><li><strong>Well-funded brokers</strong> ready to invest in top-tier regulation</li><li><strong>Established offshore brokers</strong> upgrading their credibility</li><li><strong>Institutional and professional-client brokers</strong> that need a respected licence for counterparties</li><li><strong>International groups</strong> looking for a strong regulated hub</li><li><strong>Fintechs</strong> building long-term, trusted trading brands</li></ul>`,
      tinted: true,
    }),
    faq({
      items: [
        {
          question: 'What licence do forex brokers need in the UK?',
          answer: `Brokers need <strong>FCA authorisation</strong> with the right investment permissions for their activities, such as dealing in investments as agent or principal and holding client money.`,
        },
        {
          question: 'How much capital do I need?',
          answer:
            'Most CFD and forex brokers dealing on own account need a permanent minimum of £750,000. The real figure is often higher once overheads, K-factors and liquidity are included.',
        },
        {
          question: 'Can UK brokers offer high leverage to retail clients?',
          answer:
            'No. Retail CFD leverage is capped, starting at 30:1 on major currency pairs and lower for other assets.',
        },
        {
          question: 'Do I need people based in the UK?',
          answer:
            'Yes. The FCA expects your mind and management to be in the UK, with senior managers and key functions properly located there.',
        },
        {
          question: 'How long does authorisation take?',
          answer:
            'The FCA aims to decide complete applications within 6 months, but the full process often takes a year or more.',
        },
        {
          question: 'Can I offer bonuses to retail clients?',
          answer: 'Generally no. FCA rules ban most trading bonuses and incentives for retail CFD clients.',
        },
      ],
    }),
    cta({
      title: 'Build a Brokerage Clients Trust',
      text: `<p>FCA authorisation takes time, capital and commitment, but nothing else gives your brokerage quite the same standing. Talk to us about your plans, and we'll help you map the path to a fully authorised UK brokerage.</p>`,
      buttons: [
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
