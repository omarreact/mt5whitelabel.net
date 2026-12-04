'use strict';

const { pageHero, proseSplit, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Vanuatu Company Formation and VFSC Licence',
  description:
    'Launch an international brokerage with a Financial Dealers Licence from the Vanuatu Financial Services Commission, a fast, flexible and widely used offshore option.',
  shareTitle: 'Vanuatu Company Formation and VFSC Licence for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'Vanuatu (VFSC)',
      muted: 'for Forex Brokers',
      title: 'Vanuatu Company Formation and VFSC Licence',
      lead: 'Launch an international brokerage with a Financial Dealers Licence from the Vanuatu Financial Services Commission, a fast, flexible and widely used offshore option.',
      buttons: [
        { label: 'Start Your Application', href: '/pages/contact-us.html' },
        { label: 'Get a Free Quote', href: '/pages/contact-us.html' },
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
      title: 'A Flexible Offshore Licence With Real Regulation',
      text: `<p>Vanuatu, an island nation in the South Pacific, has been licensing financial dealers for years. Many international forex and CFD brokers hold a Vanuatu licence for clients outside heavily restricted markets, usually because it combines reasonable costs with fewer restrictions on trading conditions.</p>
<p>The licence is the Financial Dealers Licence, issued by the Vanuatu Financial Services Commission (VFSC) under the Financial Dealers Licensing Act. A <strong>VFSC licence</strong> covers forex, CFDs and other instruments, and it's widely accepted by liquidity providers and payment processors that work with offshore brokers.</p>`,
    }),
    mediaSplit({
      title: 'Why Brokers Choose Vanuatu',
      items: [
        '<strong>Reasonable costs.</strong> Much cheaper to set up and run than tier-1 licences.',
        `<strong>Flexible trading conditions.</strong> Brokers generally have freedom on leverage and product range.`,
        `<strong>Tiered licence classes.</strong> Choose the scope that matches your business, and expand later.`,
        `<strong>Industry acceptance.</strong> Many LPs, prime-of-prime providers and PSPs work with VFSC-licensed brokers.`,
        '<strong>Asia-Pacific time zone.</strong> A natural base for clients across Asia and Oceania.',
        '<strong>Tax-efficient environment.</strong> Speak with a tax adviser about your structure.',
      ],
    }),
    proseSplit({
      title: 'Licence Classes',
      text: `<p>The VFSC offers four classes of Financial Dealers Licence, each covering a different range of instruments. Most forex and CFD brokers apply for the classes covering foreign exchange and derivatives. Digital assets sit in a separate class with its own requirements.</p>
<p>We'll help you choose the right classes for your business, so your licence covers exactly what you plan to offer.</p>`,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/office-desk-computer.webp',
        alt: 'Person working at a desktop computer',
        width: 1500,
        height: 1000,
      },
      title: 'Key Requirements',
      items: [
        'A Vanuatu company',
        'A statutory bond deposit with the VFSC',
        'Minimum paid-up capital for your licence class',
        'A physical office in Vanuatu',
        'Fit and proper directors and shareholders, with relevant experience',
        'A detailed business plan',
        'AML, KYC and compliance policies',
        'Professional indemnity insurance',
        'Annual audited financial statements',
      ],
    }),
    cardSteps({
      title: 'Our Vanuatu Setup Process',
      badge: '<strong>Typical timeline: 3 to 6 months.</strong>',
      cards: [
        { title: 'Consultation', text: 'We review your business model, target markets and budget.' },
        { title: 'Company Incorporation', text: 'Your Vanuatu company is incorporated and your structure is set up.' },
        {
          title: 'Application Preparation',
          text: 'We help prepare your business plan, policies and VFSC application.',
        },
        {
          title: 'Bond, Capital and Office',
          text: 'We guide you through the bond deposit, capital and local office setup.',
        },
        { title: 'VFSC Review', text: 'Your application is submitted, and we support you through any questions.' },
        {
          title: 'Licence and Launch',
          text: "Once you're licensed, we help set up your trading platform, liquidity, CRM and payments.",
        },
      ],
    }),
    proseSplit({
      title: 'Things to Consider',
      text: `<ul><li>A VFSC licence is offshore regulation, not tier-1. Clients and partners will see the difference.</li><li>Some banks and PSPs are cautious with offshore brokers.</li><li>Many countries restrict offshore brokers from marketing to their residents.</li></ul>
<p>Many brokers use Vanuatu as an international entity alongside a stronger licence, or as a step toward one.</p>`,
      tinted: true,
    }),
    faq({
      items: [
        {
          question: 'What licence do forex brokers need in Vanuatu?',
          answer: `Brokers need a Financial Dealers Licence, commonly called a <strong>VFSC licence</strong>, issued by the Vanuatu Financial Services Commission.`,
        },
        {
          question: 'How much does it cost?',
          answer:
            "Costs include government fees, a bond deposit, capital and setup expenses. We'll give you a full breakdown based on your licence classes.",
        },
        { question: 'Do I need an office in Vanuatu?', answer: 'Yes. A physical office in Vanuatu is required.' },
        {
          question: 'Can I offer crypto?',
          answer: 'Digital assets fall under a separate licence class with additional requirements.',
        },
        { question: 'How long does licensing take?', answer: 'Most applications take 3 to 6 months.' },
        {
          question: 'Can I serve clients worldwide?',
          answer:
            'You can serve international clients, but you must follow the local rules in each country you market to.',
        },
      ],
    }),
    cta({
      title: 'Start Your Vanuatu Brokerage',
      text: `<p>Vanuatu gives you a flexible, cost-effective regulated base for international clients. Talk to us, and we'll guide you from incorporation to a VFSC licence and a platform ready to trade.</p>`,
      buttons: [
        { label: 'Book a Consultation', href: '/pages/contact-us.html' },
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
