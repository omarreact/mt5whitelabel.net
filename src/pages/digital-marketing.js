'use strict';

const { pageHero, proseSplit, cardGrid, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Digital Marketing for Forex Brokers | mt5whitelabel.net',
  description:
    'Data-driven campaigns that bring in registrations, deposits and active traders, built around the strict rules of financial advertising.',
  shareTitle: 'Digital Marketing and Advertising for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'Digital Marketing',
      muted: 'for Forex Brokers',
      title: 'Digital Marketing and Advertising',
      lead: 'Data-driven campaigns that bring in registrations, deposits and active traders, built around the strict rules of financial advertising.',
      buttons: [
        { label: 'Get a Marketing Plan', href: '/pages/contact-us.html' },
        { label: 'Talk to a Strategist', href: '/pages/contact-us.html' },
      ],
      photos: [
        {
          src: '/images/banners/office-desk-computer.webp',
          alt: 'Person working at a desktop computer',
          width: 1500,
          height: 1000,
        },
        {
          src: '/images/banners/team-meeting.webp',
          alt: 'Business team meeting around a table',
          width: 960,
          height: 633,
        },
      ],
    }),
    proseSplit({
      title: 'Getting Traders Is Hard. Getting the Right Ones Is Harder.',
      text: `<p>Forex is one of the most expensive and tightly controlled niches in digital advertising. Ad platforms ask for certifications, limit where you can run ads and reject creatives for small wording issues. Many brokers spend heavily on clicks that never become deposits.</p>
<p>Our <strong>forex digital marketing</strong> service focuses on what actually matters: funded accounts and active traders. We plan, run and optimise campaigns across the channels that work for brokers, while keeping everything compliant with platform rules and your regulator.</p>`,
    }),
    cardGrid({
      title: 'Channels We Use',
      cards: [
        {
          shape: 3,
          title: 'Search Advertising',
          text: 'Paid search campaigns targeting traders actively looking for brokers, where your licence and target country allow.',
        },
        {
          shape: 4,
          title: 'Social Media Advertising',
          text: "Paid campaigns on social platforms, set up in line with each platform's financial services policies.",
        },
        {
          shape: 5,
          title: 'Programmatic and Display',
          text: 'Banner and native ads on finance and trading websites through specialist ad networks.',
        },
        {
          shape: 6,
          title: 'Affiliate and IB Marketing',
          text: 'Building and managing affiliate and introducing broker programmes that bring in clients on a performance basis.',
        },
        {
          shape: 7,
          title: 'Email Marketing',
          text: 'Onboarding sequences, reactivation campaigns, newsletters and promotions that turn sign-ups into depositors.',
        },
        {
          shape: 8,
          title: 'Influencer Partnerships',
          text: 'Working with trading educators and creators, with clear disclosures and compliance checks.',
        },
        {
          shape: 9,
          title: 'Webinars and Events',
          text: 'Online and in-person events that build trust and generate qualified leads.',
        },
      ],
    }),
    mediaSplit({
      title: 'Full-Funnel Approach',
      intro: '<p>We look at the whole journey, not just the first click:</p>',
      items: [
        '<strong>Awareness.</strong> Getting your brand in front of the right traders.',
        '<strong>Acquisition.</strong> Driving registrations through targeted campaigns.',
        '<strong>Activation.</strong> Turning registrations into first deposits.',
        '<strong>Retention.</strong> Keeping clients trading and depositing again.',
        '<strong>Referral.</strong> Encouraging satisfied clients and partners to bring others.',
      ],
    }),
    mediaSplit({
      photo: { src: '/images/banners/abstract-teal-waves.webp', alt: '', width: 1000, height: 1000 },
      title: 'Built Around Compliance',
      items: [
        'Ads and landing pages reviewed against platform policies',
        'Risk warnings and regulatory disclosures included where required',
        'Targeting limited to countries your licence permits',
        'No misleading claims about profits or returns',
        'Support with platform certifications where needed',
      ],
      after: `<p>Compliance protects your ad accounts and your licence, so it's built into every campaign from the start.</p>`,
    }),
    proseSplit({
      title: 'Tracking and Reporting',
      text: `<p>We set up tracking that follows clients from first click to deposit, connected to your CRM where possible. That lets us measure cost per registration, cost per first-time deposit and return on ad spend, so your budget goes to the channels that actually bring in traders.</p>`,
    }),
    cardSteps({
      title: 'Our Process',
      cards: [
        { title: 'Discovery', text: 'We learn about your licence, target markets, budget and goals.' },
        { title: 'Strategy', text: 'We choose channels, audiences, messages and budgets.' },
        { title: 'Setup', text: 'We build campaigns, landing pages, tracking and creatives.' },
        { title: 'Launch', text: 'Campaigns go live with close monitoring in the early weeks.' },
        { title: 'Optimise', text: 'We test, adjust and move budget toward what performs best.' },
        { title: 'Report', text: 'You get clear monthly reports tied to registrations and deposits.' },
      ],
    }),
    faq({
      items: [
        {
          question: 'What does forex digital marketing include?',
          answer: `<strong>Forex digital marketing</strong> covers strategy, paid search, paid social, display, affiliate and IB marketing, email, influencer campaigns, tracking and reporting for brokers.`,
        },
        {
          question: 'Can forex brokers advertise on major ad platforms?',
          answer:
            'Often yes, but rules vary by platform and country. Some require certification or limit targeting. We help you work within those rules.',
        },
        {
          question: 'How do you measure success?',
          answer:
            'By registrations, first-time deposits, cost per acquisition and return on ad spend, not just clicks.',
        },
        {
          question: 'Do you set up affiliate programmes?',
          answer: 'Yes. We can design, launch and manage affiliate and IB programmes.',
        },
        {
          question: 'What budget do I need?',
          answer:
            "It depends on your markets and goals. We'll recommend a realistic starting budget during your consultation.",
        },
        {
          question: 'How is pricing structured?',
          answer: 'Usually a monthly management fee, plus your ad spend. Contact us for details.',
        },
      ],
    }),
    cta({
      title: 'Grow Your Brokerage the Smart Way',
      text: `<p>Every marketing dollar should bring you closer to funded, active traders. Talk to us about campaigns built for results and compliance.</p>`,
      buttons: [
        { label: 'Get Started', href: '/pages/contact-us.html' },
        { label: 'Contact Us', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
