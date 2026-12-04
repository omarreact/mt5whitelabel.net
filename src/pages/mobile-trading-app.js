'use strict';

const { pageHero, proseSplit, cardGrid, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Branded Mobile Trading App for Brokers | mt5whitelabel.net',
  description:
    'Your own iOS and Android trading app, built under your brand, connected to your servers and ready for the App Store and Google Play.',
  shareTitle: 'Branded Mobile Trading App for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'Mobile Trading App',
      muted: 'for Forex Brokers',
      title: 'Branded Mobile Trading App',
      lead: 'Your own iOS and Android trading app, built under your brand, connected to your servers and ready for the App Store and Google Play.',
      buttons: [
        { label: 'See a Demo', href: '/pages/contact-us.html' },
        { label: 'Request a Quote', href: '/pages/contact-us.html' },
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
      title: 'Your Traders Are on Their Phones. Is Your Brand?',
      text: `<p>Look at where trades come from today and the pattern is obvious. Most retail traders check charts on the bus, open positions over lunch and close them from the sofa at night. If your brokerage doesn't have its own app, your clients are spending that time inside someone else's.</p>
<p>A branded <strong>mobile trading app</strong> changes that. Your logo sits on their home screen. Every notification comes from you. And deposits, trading and support all happen in one place that carries your name.</p>`,
    }),
    cardGrid({
      title: 'More Than Just a Trading Screen',
      intro: `<p>Standard MT4 and MT5 mobile apps are good for placing trades, but that's where they stop. Clients still have to open a browser to deposit, upload KYC documents or contact support. Our app brings all of it together.</p>`,
      cols: 4,
      cards: [
        {
          shape: 10,
          title: 'Trading',
          text: 'Live quotes, one-tap order placement, pending orders, stop loss and take profit, and position management, all connected directly to your MT4 or MT5 server.',
        },
        {
          shape: 11,
          title: 'Advanced Charting',
          text: 'Interactive charts with multiple timeframes, popular indicators and drawing tools that work comfortably on a small screen.',
        },
        {
          shape: 12,
          title: 'Account Management',
          text: 'Clients can open new live or demo accounts, switch between accounts and check balance, equity and margin in real time.',
        },
        {
          shape: 13,
          title: 'Deposits and Withdrawals',
          text: 'Built-in funding through your connected payment providers, so clients never need to leave the app to add money.',
        },
        {
          shape: 14,
          title: 'In-App KYC',
          text: 'Clients can photograph their ID and proof of address and upload them straight from their phone. Verification gets faster and drop-offs go down.',
        },
        {
          shape: 15,
          title: 'Push Notifications',
          text: 'Price alerts, margin calls, deposit confirmations, promotions and market news, sent directly to your clients.',
        },
        {
          shape: 16,
          title: 'Copy Trading and Social Features',
          text: 'Optional modules that let clients follow strategy providers, view performance stats and copy trades with a few taps.',
        },
        {
          shape: 17,
          title: 'Built-In Support',
          text: 'Live chat, ticketing and help articles inside the app, connected to your support team.',
        },
      ],
    }),
    mediaSplit({
      title: 'Fully Branded, Top to Bottom',
      items: [
        'Your app name, icon and splash screen',
        'Your colour scheme and fonts throughout',
        'Published under your own developer accounts on the App Store and Google Play',
        'Custom onboarding screens and in-app messaging',
        'Multi-language support for clients in different regions',
      ],
      after: "<p>Your clients won't see any third-party branding anywhere.</p>",
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/team-meeting.webp',
        alt: 'Business team meeting around a table',
        width: 960,
        height: 633,
      },
      title: 'Built to Connect With Your Setup',
      intro: '<p>The app works with the systems you already run:</p>',
      items: [
        'MT4 and MT5 trading servers',
        "Your forex CRM and trader's room",
        'Payment service providers',
        'KYC verification services',
        'Copy trading and PAMM modules',
        'Analytics and marketing tools',
      ],
      after: `<p>Since everything syncs, a deposit made in the app shows up in your CRM straight away, and a trade opened on mobile appears on desktop too.</p>`,
    }),
    cardSteps({
      title: 'How We Build Your App',
      badge: `<strong>Typical timeline: 4 to 8 weeks</strong>, depending on features and how long app store reviews take.`,
      cards: [
        { title: 'Planning', text: 'We confirm your features, integrations, branding and target markets.' },
        {
          title: 'Design',
          text: 'Your branding is applied across every screen, and you review and approve the layouts.',
        },
        {
          title: 'Integration',
          text: 'We connect the app to your trading servers, CRM, payment providers and KYC tools.',
        },
        {
          title: 'Testing',
          text: 'The app is tested on a wide range of devices and screen sizes, with real trading scenarios.',
        },
        {
          title: 'Store Submission',
          text: 'We prepare the listings and handle submission to the App Store and Google Play, including any review feedback.',
        },
        {
          title: 'Updates and Support',
          text: 'After launch, we keep the app updated for new OS versions, fix issues and add features as you grow.',
        },
      ],
    }),
    proseSplit({
      title: "Why It's Worth It",
      text: `<ul><li><strong>Higher engagement.</strong> Clients with an app tend to log in more often and trade more regularly.</li><li><strong>Better conversion.</strong> Mobile sign-up and KYC remove friction between registration and the first deposit.</li><li><strong>Direct communication.</strong> Push notifications reach clients far more reliably than email.</li><li><strong>Stronger brand presence.</strong> Your icon on their phone is a daily reminder of who they trade with.</li><li><strong>A real edge.</strong> Plenty of smaller brokers still don't have their own app.</li></ul>`,
      tinted: true,
    }),
    mediaSplit({
      photo: { src: '/images/banners/abstract-teal-waves.webp', alt: '', width: 1000, height: 1000 },
      title: "Who It's For",
      items: [
        `<strong>White label and grey label brokers</strong> who want to stand out from others on the same platform`,
        '<strong>Growing brokerages</strong> looking to improve client retention and activity',
        `<strong>Brokers in mobile-first markets</strong> such as Southeast Asia, Africa, Latin America and the Middle East`,
        '<strong>Prop trading firms</strong> that want a branded app for funded traders',
        '<strong>Brokers launching copy trading</strong> who need a simple mobile experience for followers',
      ],
    }),
    faq({
      items: [
        {
          question: 'Does the app work with MT4 and MT5?',
          answer:
            'Yes. It connects to either platform, or both, and clients can switch between accounts inside the app.',
        },
        {
          question: 'Will the app be published under my name?',
          answer: "Yes. It's published under your own developer accounts, with your app name, icon and branding.",
        },
        {
          question: 'Can clients deposit and complete KYC inside the app?',
          answer:
            'Yes. Funding, withdrawals and document uploads are all built in, connected to your PSPs and KYC providers.',
        },
        {
          question: 'How much does a branded mobile trading app cost?',
          answer:
            "Pricing depends on the features, integrations and number of languages you need. There's usually a build fee plus ongoing maintenance. Contact us for a quote.",
        },
        {
          question: 'Who handles app store approval?',
          answer: 'We do. We prepare the listings, submit the app and deal with any feedback from Apple or Google.',
        },
        {
          question: 'Can I add features later?',
          answer:
            'Yes. Copy trading, new payment methods, extra languages and other features can be added after launch.',
        },
      ],
    }),
    cta({
      title: "Put Your Brokerage in Your Clients' Pockets",
      text: `<p>Your traders already spend hours on their phones every day, and your brand should be part of that. Talk to us about building a mobile app that fits how your brokerage runs.</p>`,
      buttons: [
        { label: 'Book a Demo', href: '/pages/contact-us.html' },
        { label: 'Contact Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
