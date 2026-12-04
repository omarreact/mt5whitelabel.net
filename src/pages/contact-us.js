'use strict';

const { pageHero, mediaSplit, photoCards, proseSplit } = require('../components');

module.exports = {
  title: 'Contact Us | MT5 White Label Enquiries and Support',
  description:
    'Get in touch about MT5 white label setups, liquidity, CRM, payments, plugins or licensing support. Tell us about your brokerage and our team will respond.',
  shareTitle: 'Contact Us',
  sections: [
    pageHero({
      eyebrow: 'Contact Us',
      title: 'Contact Us',
      lead: "Whether you're planning your first brokerage, moving up from a grey label or adding MetaTrader 5 to an existing business, we'd like to hear what you're working on. Every setup starts with a conversation about your goals, your markets and the kind of brokerage you want to build.",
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
    mediaSplit({
      title: 'How We Can Help',
      intro: '<p>Reach out to our team about:</p>',
      items: [
        'MT5 white label setup and configuration',
        'Moving from a grey label to a white label',
        'Liquidity, bridge and risk management',
        'Broker CRM and client area integration',
        'Payment providers and integrations',
        'Plugins, including copy trading, PAMM and MAM, and prop firm rules',
        'Licensing guidance and jurisdiction choice',
        'Technical support for existing clients',
        'Partnership and referral opportunities',
      ],
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/mobile-trading-app.webp',
        alt: 'Smartphone showing a finance app',
        width: 641,
        height: 641,
      },
      title: 'Tell Us About Your Project',
      intro: `<p>The more we know upfront, the more useful our first reply will be. When you get in touch, it helps to share:</p>`,
      items: [
        '<strong>Your business stage:</strong> New brokerage, existing broker, prop firm or other',
        '<strong>Target markets:</strong> The regions or countries you plan to serve',
        '<strong>Business model:</strong> A-book, B-book, hybrid or prop trading',
        '<strong>Licence status:</strong> Whether you already hold a licence, are applying or need guidance',
        '<strong>Products:</strong> Forex, metals, indices, stocks, crypto CFDs or others',
        "<strong>Timeline:</strong> When you'd like to launch",
        '<strong>Current setup:</strong> Any platform, CRM or liquidity providers you already use',
      ],
      after: `<p>Don't worry if you don't have every answer yet. Many of our conversations start with early-stage ideas.</p>`,
    }),
    photoCards({
      title: 'What Happens Next',
      cards: [
        {
          title: 'We Review Your Enquiry',
          text: "A member of our team reads your message and looks at what you've shared about your business.",
          photo: {
            src: '/images/banners/city-skyline.webp',
            alt: 'City skyline with a business district',
            width: 666,
            height: 666,
          },
        },
        {
          title: 'We Get Back to You',
          text: 'We reply to arrange an initial discussion or answer your questions directly.',
          photo: {
            src: '/images/banners/office-desk-computer.webp',
            alt: 'Person working at a desktop computer',
            width: 1500,
            height: 1000,
          },
        },
        {
          title: 'We Understand Your Needs',
          text: 'On the first call, we talk through your goals, markets, model and timeline in more detail.',
          photo: {
            src: '/images/banners/team-meeting.webp',
            alt: 'Business team meeting around a table',
            width: 960,
            height: 633,
          },
        },
        {
          title: 'We Share a Clear Proposal',
          text: "If it's a good fit, you receive a tailored proposal outlining the setup, scope, costs and timeline.",
          photo: { src: '/images/banners/abstract-teal-waves.webp', alt: '', width: 1000, height: 1000 },
        },
      ],
    }),
    proseSplit({
      title: 'Existing Clients',
      text: `<p>If you're already working with us and need technical help, please use your dedicated support channel or contact your account manager directly, so your request reaches the right person quickly. For urgent platform issues during market hours, mark your message as urgent.</p>`,
    }),
    proseSplit({
      title: 'Partnerships',
      text: `<p>We work with liquidity providers, payment companies, law firms, corporate service providers, introducing brokers and technology vendors. If you'd like to explore working together, get in touch and tell us a little about your business and what you have in mind.</p>`,
    }),
    proseSplit({
      title: 'Your Information',
      text: `<p>Any details you share with us are handled carefully and used only to respond to your enquiry and discuss our services. You can read more in our Privacy Policy.</p>`,
    }),
  ],
};
