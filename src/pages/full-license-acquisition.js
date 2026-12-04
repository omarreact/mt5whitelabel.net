'use strict';

const { pageHero, proseSplit, cardSteps, cardGrid, mediaSplit, faq, cta } = require('../components');

module.exports = {
  title: 'Full Forex Licence Acquisition Services | mt5whitelabel.net',
  description:
    'From choosing the right jurisdiction to receiving your licence, we handle the entire process so you can focus on building your brokerage.',
  shareTitle: 'Full Forex Licence Acquisition Services',
  sections: [
    pageHero({
      eyebrow: 'Full Licence Acquisition',
      title: 'Full Forex Licence Acquisition Services',
      lead: 'From choosing the right jurisdiction to receiving your licence, we handle the entire process so you can focus on building your brokerage.',
      buttons: [
        { label: 'Start Your Licence Journey', href: '/pages/contact-us.html' },
        { label: 'Book a Free Consultation', href: '/pages/contact-us.html' },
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
      title: "Getting Licensed Shouldn't Feel Like Guesswork",
      text: `<p>Most founders don't struggle because they lack ambition. They struggle because licensing is confusing. Each regulator has its own rules, capital levels, staffing expectations and paperwork, and one weak document can add months to the process.</p>
<p>Our <strong>forex licence acquisition</strong> service takes that weight off your shoulders. We guide you from the first strategy call to the day your licence is issued, and then help you get your brokerage ready to trade. You get one team, one plan and a clear view of every step.</p>`,
    }),
    cardSteps({
      title: 'Jurisdictions We Work With',
      eyebrow: 'Highlights',
      cards: [
        {
          shape: 19,
          title: 'Tier-1 Regulators',
          text: 'UK (FCA), Cyprus (CySEC) and Australia (ASIC), for brokers who want the strongest credibility and access to major markets.',
        },
        {
          shape: 20,
          title: 'Respected Mid-Tier Options',
          text: 'UAE (DFSA and FSRA), Mauritius (FSC), Seychelles (FSA) and Labuan, Malaysia (Labuan FSA), for a balance of reputation, cost and speed.',
        },
        {
          shape: 21,
          title: 'Offshore and Entry-Level Options',
          text: 'Belize (FSC), Vanuatu (VFSC), Saint Lucia and Comoros, for brokers who need to launch quickly or want an international entity alongside a stronger licence.',
        },
      ],
      outro: "<p>Not sure which fits? That's where we start.</p>",
    }),
    cardGrid({
      title: "What's Included",
      cards: [
        {
          shape: 22,
          title: 'Jurisdiction Strategy',
          text: 'We compare regulators based on your budget, target clients, business model and timeline, then recommend the best fit, or a combination of licences if that makes more sense.',
        },
        {
          shape: 23,
          title: 'Company Formation',
          text: 'We help incorporate your company, set up the ownership structure and arrange registered agents, offices and local requirements.',
        },
        {
          shape: 24,
          title: 'Business Plan and Financial Projections',
          text: 'A regulator-ready business plan that explains your model, risks, controls and three-year financial forecasts.',
        },
        {
          shape: 25,
          title: 'Policies and Manuals',
          text: 'Compliance, AML/KYC, risk management, client money, best execution, conflicts of interest and complaints handling, all tailored to your jurisdiction.',
        },
        {
          shape: 26,
          title: 'Key Personnel Support',
          text: 'Help identifying and preparing directors, compliance officers, MLROs and other key function holders who meet fit and proper standards.',
        },
        {
          shape: 27,
          title: 'Application Submission',
          text: 'We assemble, review and submit your full application, making sure nothing is missing.',
        },
        {
          shape: 28,
          title: 'Regulator Liaison',
          text: 'We manage questions, requests for information and meetings with the regulator throughout the review.',
        },
        {
          shape: 29,
          title: 'Banking and Capital Guidance',
          text: 'Support with opening corporate and client accounts, depositing capital and meeting ongoing capital rules.',
        },
        {
          shape: 30,
          title: 'Technology Setup',
          text: 'MT4 or MT5, liquidity, forex CRM, payment gateways and hosting, ready by the time your licence arrives.',
        },
      ],
    }),
    cardSteps({
      title: 'How the Process Works',
      cards: [
        { title: 'Discovery Call', text: 'We learn about your goals, budget and timeline.' },
        { title: 'Jurisdiction Recommendation', text: 'You receive a clear comparison and our honest recommendation.' },
        {
          title: 'Company and Structure Setup',
          text: 'Your company is incorporated and your corporate structure is put in place.',
        },
        {
          title: 'Documentation',
          text: 'We prepare your business plan, policies, manuals and application forms with your input.',
        },
        {
          title: 'Submission and Review',
          text: 'Your application goes to the regulator, and we handle the back-and-forth.',
        },
        { title: 'Licence Approval', text: 'Once approved, we help you meet any final conditions.' },
        {
          title: 'Launch',
          text: 'Your technology, banking and payments are switched on and you start onboarding clients.',
        },
      ],
    }),
    mediaSplit({
      title: 'Why Work With Us',
      items: [
        `<strong>One team from start to finish.</strong> No juggling separate consultants, lawyers and tech providers.`,
        `<strong>Honest advice.</strong> If a jurisdiction isn't right for you, we'll say so before you spend money on it.`,
        `<strong>Industry focus.</strong> We work with forex and CFD brokers every day, so we know what regulators look for.`,
        `<strong>Licence plus technology.</strong> You don't just get approved. You get a brokerage that's ready to trade.`,
        `<strong>Clear pricing.</strong> You'll know the costs upfront, including government fees and capital.`,
      ],
    }),
    faq({
      items: [
        {
          question: 'What does forex licence acquisition include?',
          answer: `<strong>Forex licence acquisition</strong> covers everything needed to get licensed: jurisdiction selection, company formation, documentation, application submission, regulator liaison and launch support.`,
        },
        {
          question: 'Can you guarantee approval?',
          answer:
            'No one honestly can, since every regulator makes its own decision. What we do is prepare a strong application and make sure you meet the requirements before you apply.',
        },
        {
          question: 'How long does it take?',
          answer:
            'It depends on the jurisdiction. Offshore licences can take a few weeks to a few months, while tier-1 licences often take a year or more.',
        },
        {
          question: 'How much does it cost?',
          answer:
            "Costs vary widely by jurisdiction, from modest offshore setups to tier-1 licences needing significant capital. We'll give you a full breakdown during your consultation.",
        },
        {
          question: 'Can I hold more than one licence?',
          answer:
            'Yes. Many brokers combine a strong licence for core markets with an offshore entity for international clients.',
        },
        {
          question: 'Do you help after the licence is issued?',
          answer: 'Yes. We offer ongoing compliance, renewal and maintenance support.',
        },
      ],
    }),
    cta({
      title: "Let's Get Your Brokerage Licensed",
      text: `<p>The right licence is the foundation of a brokerage that lasts. Talk to us, and we'll help you choose your jurisdiction and take care of the rest.</p>`,
      buttons: [
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
