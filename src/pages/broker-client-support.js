'use strict';

const { pageHero, proseSplit, cardGrid, mediaSplit, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Outsourced Client Support for Brokers | mt5whitelabel.net',
  description:
    'Trained, multilingual support agents who understand trading, ready to look after your clients by chat, email and phone.',
  shareTitle: 'Outsourced Client Support for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'Broker Client Support',
      muted: 'for Forex Brokers',
      title: 'Outsourced Client Support',
      lead: 'Trained, multilingual support agents who understand trading, ready to look after your clients by chat, email and phone.',
      buttons: [
        { label: 'Get a Support Plan', href: '/pages/contact-us.html' },
        { label: 'Talk to Our Team', href: '/pages/contact-us.html' },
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
      title: 'Great Support Keeps Traders Loyal',
      text: `<p>Traders don't usually leave a broker because of one bad trade. They leave because a withdrawal took too long and nobody replied, or because they asked a simple question and got a copy-paste answer three days later. Support is often the difference between a client who funds again and one who moves on.</p>
<p>Our <strong>broker client support</strong> service gives you a trained team that understands forex, trading platforms and brokerage operations. We handle client queries under your brand, quickly and professionally, so you can grow without building a large in-house team.</p>`,
    }),
    cardGrid({
      title: 'What Our Team Handles',
      cards: [
        {
          shape: 13,
          title: 'Account and Onboarding Help',
          text: 'Registration questions, account types, KYC document guidance and account verification follow-up.',
        },
        {
          shape: 14,
          title: 'Deposits and Withdrawals',
          text: 'Payment method questions, status updates, pending transactions and common payment issues.',
        },
        {
          shape: 15,
          title: 'Platform Support',
          text: 'Help with MT4, MT5, web and mobile platforms, including login issues, installation, order types and charting.',
        },
        {
          shape: 16,
          title: 'Trading Questions',
          text: 'Explaining spreads, swaps, margin, leverage and trading conditions in plain language.',
        },
        {
          shape: 17,
          title: 'IB and Partner Queries',
          text: 'Answering introducing broker questions about commissions, referral links and reports.',
        },
        {
          shape: 18,
          title: 'Ticket Management',
          text: 'Logging, prioritising and escalating issues to your back-office, dealing or compliance teams.',
        },
        {
          shape: 19,
          title: 'Retention and Re-Engagement',
          text: 'Friendly follow-ups with inactive or unfunded clients to help them get started.',
        },
      ],
    }),
    mediaSplit({
      title: 'Support Channels',
      items: [
        "<strong>Live chat</strong> on your website, trader's room and mobile app",
        '<strong>Email and ticketing</strong> through your CRM or help desk',
        '<strong>Phone support</strong> with local or international numbers',
        '<strong>Messaging apps</strong> such as WhatsApp and Telegram',
      ],
    }),
    proseSplit({
      title: 'Languages and Coverage',
      text: `<p>We provide support in major languages across Europe, Asia, the Middle East, Africa and Latin America. You choose your hours, from business-hours support to round-the-clock coverage during trading days.</p>`,
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/office-desk-computer.webp',
        alt: 'Person working at a desktop computer',
        width: 1500,
        height: 1000,
      },
      title: 'Built Around Your Brand and Rules',
      items: [
        'Agents introduce themselves as part of your team',
        'Responses follow your tone, policies and approved scripts',
        'Clear escalation paths for compliance, payments and dealing issues',
        'Agents trained on your products, platforms and procedures',
        'No financial advice and no promises beyond your policies',
      ],
      after: '<p>Your clients get a consistent experience, and you stay in control.</p>',
    }),
    cardSteps({
      title: 'How We Set It Up',
      cards: [
        { title: 'Requirements', text: 'We agree on channels, languages, hours, volumes and service levels.' },
        { title: 'Knowledge Base', text: 'We build or review your FAQs, scripts and escalation procedures.' },
        { title: 'Training', text: 'Agents are trained on your products, platforms, payment methods and policies.' },
        {
          title: 'System Access',
          text: 'We connect to your CRM, help desk and chat tools with the right access controls.',
        },
        { title: 'Go Live', text: 'Support starts, and we monitor quality closely in the first weeks.' },
        {
          title: 'Reporting',
          text: 'You get regular reports on response times, ticket volumes, satisfaction scores and common issues.',
        },
      ],
    }),
    proseSplit({
      title: 'Why Outsource Support',
      text: `<ul><li><strong>Lower costs</strong> than hiring, training and managing your own team</li><li><strong>Scale up or down</strong> quickly as volumes change</li><li><strong>Multilingual coverage</strong> without hiring in every market</li><li><strong>Industry knowledge</strong> from day one</li><li><strong>More time</strong> for your team to focus on growth and operations</li></ul>`,
      tinted: true,
    }),
    faq({
      items: [
        {
          question: 'What is broker client support?',
          answer: `<strong>Broker client support</strong> is an outsourced service where trained agents handle your clients' questions about accounts, payments, platforms and trading, under your brand.`,
        },
        {
          question: "Will clients know you're an outsourced team?",
          answer: 'No. Our agents work under your brand and follow your guidelines.',
        },
        {
          question: 'Do your agents give trading advice?',
          answer: 'No. They explain how things work but never give financial advice.',
        },
        {
          question: 'Which languages do you support?',
          answer:
            "We support major languages across key forex markets. Tell us your target regions and we'll confirm coverage.",
        },
        {
          question: 'Can you work with our CRM?',
          answer: 'Yes. We can work inside your existing CRM, help desk and chat systems.',
        },
        {
          question: 'How is pricing structured?',
          answer: 'Pricing depends on channels, languages, hours and volume. Contact us for a quote.',
        },
      ],
    }),
    cta({
      title: 'Give Your Clients the Support They Deserve',
      text: `<p>Fast, friendly, knowledgeable support keeps traders happy and accounts active. Talk to us about a support plan that fits your brokerage.</p>`,
      buttons: [
        { label: 'Get Started', href: '/pages/contact-us.html' },
        { label: 'Contact Us', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
