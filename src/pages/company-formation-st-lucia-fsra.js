'use strict';

const { pageHero, proseSplit, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'St. Lucia Company Formation for Forex Brokers',
  description:
    'Set up an international brokerage company in Saint Lucia quickly and affordably, with the right structure for serving clients worldwide.',
  sections: [
    pageHero({
      eyebrow: 'St. Lucia (FSRA)',
      muted: 'for Forex Brokers',
      title: 'St. Lucia Company Formation',
      lead: 'Set up an international brokerage company in Saint Lucia quickly and affordably, with the right structure for serving clients worldwide.',
      buttons: [
        { label: 'Start Your Setup', href: '/pages/contact-us.html' },
        { label: 'Get a Free Consultation', href: '/pages/contact-us.html' },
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
      title: 'A Fast Route Into the Forex Market',
      text: `<p>Not every broker needs to start with a tier-1 licence and a seven-figure budget. For many new brokerages and prop trading firms, the first priority is getting a properly structured company running quickly, then building toward heavier regulation as the business grows.</p>
<p>That's where <strong>St. Lucia company formation</strong> comes in. Saint Lucia's International Business Company (IBC) framework lets brokers incorporate within days, with full foreign ownership, low running costs and a tax-efficient structure. It's become a popular base for new forex brokers, CFD providers and prop firms serving international clients.</p>`,
    }),
    mediaSplit({
      title: 'Who Regulates What in Saint Lucia',
      intro: `<p>It's worth being clear about how the framework works, because "St. Lucia forex licence" is often used loosely online.</p>`,
      items: [
        `<strong>The Financial Services Regulatory Authority (FSRA)</strong> supervises non-bank financial services in Saint Lucia, including International Business Companies and money services businesses.`,
        `<strong>The Eastern Caribbean Securities Regulatory Commission (ECSRC)</strong> issues formal securities dealer licences across the Eastern Caribbean.`,
      ],
      after: `<p>Most international forex and CFD brokers in Saint Lucia operate as IBCs serving clients outside Saint Lucia and the wider CARICOM region. Depending on your business model, you may not need a dedicated brokerage licence. If your model involves currency exchange, money transfer or serving local residents, additional licensing may apply. We'll help you confirm exactly what applies to you before you start.</p>`,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/office-desk-computer.webp',
        alt: 'Person working at a desktop computer',
        width: 1500,
        height: 1000,
      },
      title: 'Why Brokers Choose Saint Lucia',
      items: [
        '<strong>Speed.</strong> IBC incorporation can be done in a matter of days.',
        '<strong>Low setup and running costs.</strong> Much cheaper than Cyprus, the UK or the UAE.',
        '<strong>100% foreign ownership.</strong> No local shareholders required.',
        '<strong>No resident director requirement</strong> for an IBC.',
        `<strong>Tax efficiency.</strong> IBCs benefit from favourable treatment on foreign-sourced income. Confirm your position with a tax adviser.`,
        `<strong>Privacy.</strong> Beneficial ownership details are filed with the regulator but aren't publicly listed.`,
        `<strong>A launch pad.</strong> Many brokers start in Saint Lucia while applying for licences in Mauritius, Seychelles or elsewhere.`,
      ],
    }),
    proseSplit({
      title: "What You'll Need",
      text: `<p>To set up a Saint Lucia IBC for your brokerage, you'll typically need:</p>
<ul><li>A unique company name, reserved through a registered agent</li><li>Memorandum and articles of association</li><li>At least one director and one shareholder (individuals or companies)</li><li>A registered agent and registered office in Saint Lucia</li><li>KYC documents for directors, shareholders and beneficial owners</li><li>A clear description of your business activities</li><li>AML and KYC policies for client onboarding</li><li>Client terms, risk disclosures and a privacy policy for your website</li></ul>`,
      tinted: true,
    }),
    cardSteps({
      title: 'Our Setup Process',
      badge: `<strong>Typical timeline:</strong> Company incorporation usually takes about a week. Banking and payment setup can take several weeks longer.`,
      cards: [
        {
          title: 'Business Model Review',
          text: 'We look at your services, target countries and client base to confirm Saint Lucia is the right fit and identify any licensing needs.',
        },
        { title: 'Name Reservation', text: 'We help check and reserve your company name through a registered agent.' },
        { title: 'Incorporation', text: 'Your IBC is incorporated, and your corporate documents are prepared.' },
        {
          title: 'Compliance Framework',
          text: 'We help you put AML, KYC and risk policies in place, along with client agreements and website disclosures.',
        },
        {
          title: 'Banking and Payments',
          text: 'We guide you on corporate banking and introduce you to payment providers that work with Saint Lucia entities.',
        },
        {
          title: 'Technology and Launch',
          text: 'We set up your trading platform, liquidity, CRM and payments so you can start onboarding clients.',
        },
      ],
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/team-meeting.webp',
        alt: 'Business team meeting around a table',
        width: 960,
        height: 633,
      },
      title: 'Things to Consider',
      intro: `<p>Saint Lucia is fast and affordable, but it isn't right for every broker. Before you commit, keep in mind:</p>`,
      items: [
        `<strong>Perceived credibility.</strong> An IBC without a dedicated licence doesn't carry the same weight with clients as an FSC, FSA or tier-1 licence.`,
        `<strong>Banking and PSPs.</strong> Some banks and payment providers prefer to work with licensed entities, which can limit your options.`,
        `<strong>Marketing restrictions.</strong> Many countries restrict offshore brokers from targeting their residents, regardless of where the company is based.`,
        `<strong>Rules can change.</strong> Offshore frameworks change over time, so staying compliant takes ongoing attention.`,
      ],
      after: `<p>We'll give you an honest view of whether Saint Lucia suits your plans, or whether another jurisdiction would serve you better.</p>`,
    }),
    proseSplit({
      title: 'Who It Suits',
      text: `<ul><li><strong>New brokers</strong> who want to launch quickly on a lean budget</li><li><strong>Prop trading firms</strong> that need a structured, international company</li><li><strong>Brokers awaiting a licence elsewhere</strong> who want to start operating in the meantime</li><li><strong>Fintechs testing a trading product</strong> before committing to full regulation</li><li><strong>Groups adding an international entity</strong> to an existing structure</li></ul>`,
      tinted: true,
    }),
    faq({
      items: [
        {
          question: 'Do I need a forex licence in Saint Lucia?',
          answer:
            "It depends on your business model. Many international brokers operate as IBCs without a dedicated brokerage licence, as long as they don't serve local or CARICOM residents. Currency exchange and money transfer activities may need FSRA authorisation. We'll confirm your exact position.",
        },
        {
          question: 'How long does St. Lucia company formation take?',
          answer: 'Incorporating an IBC usually takes around a week. Banking and payment setup take longer.',
        },
        {
          question: 'Can foreigners own 100% of the company?',
          answer: 'Yes. A Saint Lucia IBC can be fully foreign-owned.',
        },
        { question: 'Do I need a local director?', answer: "No. An IBC doesn't require a resident director." },
        {
          question: 'Can I open a bank account?',
          answer:
            "Yes, though options for forex-related companies can be limited. We'll guide you towards suitable banking and payment partners.",
        },
        {
          question: 'Can I move to a stronger licence later?',
          answer:
            'Yes. Many brokers start in Saint Lucia and later add licences in Mauritius, Seychelles or elsewhere as they grow.',
        },
      ],
    }),
    cta({
      title: 'Get Your Brokerage Off the Ground',
      text: `<p>Saint Lucia offers one of the quickest ways to get an international brokerage company running. Talk to us about your plans, and we'll help you set up the right structure, compliance framework and technology to launch with confidence.</p>`,
      buttons: [
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
