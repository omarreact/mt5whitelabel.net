'use strict';

const { pageHero, proseSplit, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Seychelles Company Formation and FSA Licence',
  description:
    'Launch a regulated forex and CFD brokerage through one of the most widely used offshore jurisdictions, with guidance from incorporation to licence approval.',
  shareTitle: 'Seychelles Company Formation and FSA Licence for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'Seychelles (FSA)',
      muted: 'for Forex Brokers',
      title: 'Seychelles Company Formation and FSA Licence',
      lead: 'Launch a regulated forex and CFD brokerage through one of the most widely used offshore jurisdictions, with guidance from incorporation to licence approval.',
      buttons: [
        { label: 'Start Your Application', href: '/pages/contact-us.html' },
        { label: 'Get a Free Quote', href: '/pages/contact-us.html' },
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
      title: 'The Offshore Licence Many Global Brokers Hold',
      text: `<p>Look through the entities behind many big international forex brands and you'll often find a Seychelles company among them. Brokers use it to serve clients outside heavily restricted markets, usually alongside a licence in Europe, Australia or elsewhere.</p>
<p>The licence they hold is the <strong>Securities Dealer Licence</strong>, issued by the Financial Services Authority (FSA) of Seychelles under the Securities Act 2007. In the industry it's often just called the Seychelles forex licence. It covers forex, CFDs and other instruments, and it remains one of the most practical regulated routes for brokers targeting international clients.</p>`,
    }),
    mediaSplit({
      title: 'Why Brokers Choose Seychelles',
      items: [
        `<strong>Accessible capital.</strong> Capital requirements are modest compared with tier-1 regulators.`,
        '<strong>Faster than most.</strong> Licensing moves more quickly than in Europe, the UK or the UAE.',
        `<strong>Flexible trading conditions.</strong> Brokers generally have more freedom on leverage and product range than in tightly restricted markets.`,
        `<strong>Global client reach.</strong> Serve clients in many countries, subject to each country's own rules.`,
        `<strong>Established reputation among brokers.</strong> Many well-known brands use Seychelles as their international entity.`,
        `<strong>Favourable tax environment.</strong> Seychelles has a competitive tax regime for licensed brokers that meet substance rules. Confirm the details with a tax adviser.`,
      ],
    }),
    proseSplit({
      title: 'A Tighter Framework Than Before',
      text: `<p>Seychelles isn't the "easy" offshore option it was ten years ago. Amendments to the Securities Act in 2024 raised the bar. Paid-up capital requirements went up, substance requirements got stricter, and the FSA now looks harder at governance, risk management and local presence.</p>
<p>For serious brokers, that's good news. A Seychelles licence now carries more credibility with banks, payment providers and clients than it used to. It does, however, mean your application needs to be properly prepared, with real substance behind it.</p>`,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/data-center-servers.webp',
        alt: 'Rows of servers in a data centre',
        width: 874,
        height: 576,
      },
      title: 'Key Requirements',
      intro: "<p>To get a Securities Dealer Licence, you'll typically need:</p>",
      items: [
        'A Seychelles-incorporated company',
        'Minimum paid-up capital, held in an approved bank account and maintained at all times',
        'A local office in Seychelles',
        'A compliance officer and MLRO resident in Seychelles',
        "At least one person holding the FSA's Securities Dealer Representative accreditation",
        'A detailed business plan and financial projections',
        'AML, KYC, risk management and client money policies',
        'Fit and proper documents for shareholders, directors and key staff',
        "Proper corporate governance under the FSA's governance code",
        'Trading platform and technology arrangements',
      ],
      after: `<p>We'll walk you through each requirement and help you meet the substance rules properly, not just on paper.</p>`,
    }),
    cardSteps({
      title: 'Our Seychelles Setup Process',
      badge: `<strong>Typical timeline: 3 to 6 months</strong>, depending on how complete your application is and how quickly FSA queries are answered.`,
      cards: [
        {
          title: 'Initial Assessment',
          text: 'We review your business model, target markets and budget, and confirm Seychelles fits your plans.',
        },
        {
          title: 'Company Incorporation',
          text: 'We help register your Seychelles company and set up the right shareholding structure.',
        },
        {
          title: 'Local Substance',
          text: 'We help arrange your local office, resident compliance staff and the accredited Securities Dealer Representative.',
        },
        {
          title: 'Banking and Capital',
          text: 'We guide you through opening an approved bank account and depositing the required capital.',
        },
        {
          title: 'Application Preparation',
          text: 'We help prepare your business plan, manuals, policies, projections and FSA application forms.',
        },
        {
          title: 'FSA Review and Approval',
          text: "Your application is submitted, and we support you through the FSA's questions until the licence is granted.",
        },
      ],
    }),
    proseSplit({
      title: 'Ready to Trade on Day One',
      text: `<p>We don't stop at the licence. While your application is in progress, we can set up your MT4 or MT5 platform, liquidity, forex CRM, payment gateways and hosting. That way, your brokerage is ready to onboard clients the day the licence arrives.</p>`,
    }),
    proseSplit({
      title: 'Who Seychelles Is Best For',
      text: `<ul><li><strong>New brokers</strong> who want real regulation without tier-1 costs</li><li><strong>Established brokers</strong> setting up an international entity for clients outside their main jurisdiction</li><li><strong>Unregulated brokers</strong> looking to move into a licensed setup</li><li><strong>Brokers targeting Asia, Africa, Latin America and the Middle East</strong></li><li><strong>Multi-asset platforms</strong> offering forex, indices, commodities and crypto CFDs</li></ul>`,
      tinted: true,
    }),
    proseSplit({
      title: 'Seychelles or Mauritius?',
      text: `<p>Both are popular choices for international brokers, but they suit different plans. Seychelles is usually faster and lighter to set up, while Mauritius is often seen as a step up in perceived credibility. Many brokers start with one and add the other later. We'll help you compare them based on your budget, timeline and target clients.</p>`,
    }),
    faq({
      items: [
        {
          question: 'What licence do forex brokers need in Seychelles?',
          answer: `Brokers need a <strong>Securities Dealer Licence</strong> from the FSA. It's commonly called the Seychelles forex licence.`,
        },
        {
          question: 'How much capital is required?',
          answer:
            "Paid-up capital requirements went up after the 2024 amendments to the Securities Act, and the capital must be kept in an approved bank account. We'll confirm the current figure during your assessment.",
        },
        {
          question: 'Do I need staff in Seychelles?',
          answer:
            "Yes. You'll need a local office and resident compliance staff, including a compliance officer and MLRO.",
        },
        { question: 'How long does licensing take?', answer: 'Most applications take 3 to 6 months.' },
        {
          question: 'Can I offer crypto CFDs?',
          answer:
            'Yes, crypto CFDs can be offered under a Securities Dealer Licence, subject to FSA rules. Spot crypto services need a separate licence.',
        },
        {
          question: 'Can I accept clients from any country?',
          answer:
            "Not all of them. Some countries restrict or ban offshore brokers from marketing to their residents. You'll need to follow the rules in each market you target.",
        },
      ],
    }),
    cta({
      title: 'Launch Your Seychelles Brokerage',
      text: `<p>Seychelles gives you a regulated, cost-effective base for an international brokerage, as long as it's set up properly. Talk to us, and we'll guide you from incorporation to an FSA licence and a platform ready for clients.</p>`,
      buttons: [
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
