'use strict';

const { pageHero, proseSplit, mediaSplit, photoCards, cardGrid, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'FX Hosting for Forex Brokers | mt5whitelabel.net',
  description:
    'Low-latency server hosting in leading financial data centres, built to keep your trading platform fast, stable and secure around the clock.',
  shareTitle: 'FX Hosting for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'FX Hosting',
      muted: 'for Forex Brokers',
      title: 'FX Hosting',
      lead: 'Low-latency server hosting in leading financial data centres, built to keep your trading platform fast, stable and secure around the clock.',
      buttons: [
        { label: 'Get a Hosting Quote', href: '/pages/contact-us.html' },
        { label: 'Talk to an Engineer', href: '/pages/contact-us.html' },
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
      title: 'Your Servers Matter More Than You Think',
      text: `<p>Traders rarely ask where your servers are. But they notice when orders lag, when the platform freezes during news, or when they get disconnected in the middle of a trade. Behind most of those complaints is hosting that wasn't built for trading.</p>
<p>Our <strong>FX hosting</strong> puts your MT4 or MT5 servers, bridges and back-office systems in the same data centres where major banks and liquidity providers operate. Shorter distances mean faster execution, and enterprise hardware means fewer surprises when markets get busy.</p>`,
    }),
    mediaSplit({
      title: 'Data Centre Locations',
      intro: '<p>We host in the key financial hubs where liquidity sits:</p>',
      items: [
        "<strong>London (LD4 and LD5).</strong> Europe's main FX hub and home to many major LPs.",
        '<strong>New York (NY4 and NY5).</strong> The core location for US and Americas trading.',
        '<strong>Tokyo (TY3).</strong> Close to Asian liquidity and Japanese market flow.',
        `<strong>Hong Kong (HK2).</strong> Serves clients and liquidity across Greater China and Southeast Asia.`,
        '<strong>Singapore (SG1).</strong> A growing hub for Asia-Pacific brokers.',
      ],
      after: `<p>Not sure which location suits you? We'll look at where your LPs and clients are and recommend the best fit.</p>`,
    }),
    photoCards({
      title: 'Hosting Options',
      cards: [
        {
          title: 'Dedicated Servers',
          text: 'Physical servers reserved entirely for your brokerage. You get full performance with no shared resources, which makes them the right choice for trade servers and high-volume setups.',
          photo: { src: '/images/banners/abstract-teal-waves.webp', alt: '', width: 1000, height: 1000 },
        },
        {
          title: 'Virtual Private Servers',
          text: 'Cost-effective virtual machines for bridges, CRMs, web platforms, backup servers and testing environments.',
          photo: {
            src: '/images/banners/trading-screens-art.webp',
            alt: 'Illustration of trading charts on dark screens',
            width: 1000,
            height: 1000,
          },
        },
        {
          title: 'Colocation',
          text: "Bring your own hardware, and we'll provide rack space, power, cooling and connectivity in a tier-1 facility.",
          photo: {
            src: '/images/banners/stock-chart-laptop.webp',
            alt: 'Laptop showing a stock market chart',
            width: 960,
            height: 633,
          },
        },
        {
          title: 'Trader VPS',
          text: "Low-latency VPS plans you can offer to your clients for running Expert Advisors around the clock. It's a useful extra service for algo traders and an additional revenue line for you.",
          photo: {
            src: '/images/banners/data-center-servers.webp',
            alt: 'Rows of servers in a data centre',
            width: 874,
            height: 576,
          },
        },
      ],
    }),
    cardGrid({
      title: "What's Included",
      cols: 4,
      cards: [
        {
          shape: 19,
          title: 'Cross-Connects to LPs',
          text: 'Direct physical links to liquidity providers in the same building, cutting latency to sub-millisecond levels.',
        },
        {
          shape: 20,
          title: 'Redundant Infrastructure',
          text: "Backup power, network paths and hardware, so a single failure doesn't take your platform offline.",
        },
        {
          shape: 21,
          title: 'DDoS Protection',
          text: 'Always-on filtering that blocks attacks before they reach your trading servers.',
        },
        {
          shape: 22,
          title: 'Firewalls and Security',
          text: 'Managed firewalls, VPN access, intrusion detection and regular security patching.',
        },
        {
          shape: 23,
          title: 'Automated Backups',
          text: 'Scheduled backups of your trading databases and configurations, stored separately and ready to restore.',
        },
        {
          shape: 24,
          title: 'Disaster Recovery',
          text: 'Standby servers in a second location that can take over if your primary site goes down.',
        },
        {
          shape: 25,
          title: '24/7 Monitoring',
          text: 'Our engineers watch server health, network performance and uptime around the clock, and step in before small issues become outages.',
        },
        {
          shape: 26,
          title: 'Managed Support',
          text: 'OS updates, MT4 and MT5 server maintenance, performance tuning and troubleshooting, all handled by people who know trading infrastructure.',
        },
      ],
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/mobile-trading-app.webp',
        alt: 'Smartphone showing a finance app',
        width: 641,
        height: 641,
      },
      title: 'Why Low Latency Pays Off',
      items: [
        '<strong>Faster fills</strong> for your clients, with less slippage',
        '<strong>Fewer requotes and rejections</strong> during volatile periods',
        '<strong>Better pricing</strong> from LPs, who often reward fast, clean connections',
        '<strong>Happier algo traders</strong>, who are often your highest-volume clients',
        '<strong>Stronger reputation</strong> in a market where traders compare execution closely',
      ],
      after: `<p>A few milliseconds might sound small, but across thousands of trades the difference shows up in your results.</p>`,
    }),
    cardSteps({
      title: 'How We Set You Up',
      badge: '<strong>Typical setup time: 3 to 10 business days.</strong>',
      cards: [
        {
          title: 'Infrastructure Review',
          text: 'We look at your platforms, LPs, client locations and current hosting.',
        },
        {
          title: 'Architecture Plan',
          text: 'We recommend locations, server specs, backup setup and security measures.',
        },
        { title: 'Provisioning', text: 'Servers are deployed, secured and connected to your liquidity providers.' },
        {
          title: 'Migration',
          text: "If you're moving from another host, we transfer your servers with minimal downtime, usually over a weekend.",
        },
        {
          title: 'Monitoring and Support',
          text: "Once you're live, our team handles maintenance, monitoring and support around the clock.",
        },
      ],
    }),
    proseSplit({
      title: "Who It's For",
      text: `<ul><li><strong>Brokers running their own MT4 or MT5 servers</strong> under grey label or full licences</li><li><strong>Brokers unhappy with their current host</strong>, whether because of downtime, slow support or high latency</li><li><strong>Liquidity bridges and aggregators</strong> that need to sit close to LPs</li><li><strong>Prop firms</strong> running trading infrastructure for funded traders</li><li><strong>Brokers offering VPS</strong> to algo trading clients</li></ul>`,
      tinted: true,
    }),
    faq({
      items: [
        {
          question: 'What is FX hosting?',
          answer: `<strong>FX hosting</strong> is server hosting designed for the forex industry. It places trading servers, bridges and related systems in financial data centres close to liquidity providers, so execution is faster and more reliable.`,
        },
        {
          question: 'Which data centre should I choose?',
          answer:
            "Usually the one closest to your main liquidity providers. LD4 and NY4 are the most common, but your client locations also matter. We'll help you decide.",
        },
        {
          question: 'Can you migrate my existing servers?',
          answer: 'Yes. We plan and carry out migrations with minimal downtime, usually outside trading hours.',
        },
        {
          question: 'Do you manage MT4 and MT5 servers?',
          answer: 'Yes. Our managed plans cover server maintenance, updates and monitoring for both platforms.',
        },
        {
          question: 'What uptime can I expect?',
          answer: 'Our infrastructure is built with redundancy at every level. Contact us for full SLA details.',
        },
        {
          question: 'How much does hosting cost?',
          answer:
            "It depends on the location, server specs and level of management. We'll put together a quote based on your setup.",
        },
      ],
    }),
    cta({
      title: 'Give Your Platform the Foundation It Needs',
      text: `<p>Fast, stable hosting is something clients never thank you for, but they will definitely notice when it's missing. Talk to us about infrastructure built for how your brokerage trades.</p>`,
      buttons: [
        { label: 'Get a Quote', href: '/pages/contact-us.html' },
        { label: 'Speak to Our Team', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
