'use strict';

const { serviceDirectory, emailCta } = require('../components');

module.exports = {
  title: 'Services for Forex Brokers | mt5whitelabel.net',
  description:
    'Every service we offer forex brokers in one place: MT5 and MT4 white and grey label platforms, trading solutions, company formation, licensing support and marketing.',
  sections: [
    serviceDirectory({
      eyebrow: 'Our services',
      title: 'Services for Forex Brokers',
      lead: 'All of our MT5 white label, trading technology, company formation, licensing and marketing services in one place. Choose a service to see what it includes.',
      groups: [
        {
          title: 'Platforms',
          services: [
            {
              shape: 2,
              title: 'MT5 White Label',
              text: 'Launch your own branded MetaTrader 5 brokerage in weeks, without paying for a full platform licence.',
              href: '/pages/mt5-white-label.html',
            },
            {
              shape: 3,
              title: 'MT4 White Label',
              text: 'Give your traders the MetaTrader 4 platform they already know, branded as your own and ready to go live in weeks.',
              href: '/pages/mt4-white-label.html',
            },
            {
              shape: 4,
              title: 'MT5 Grey Label',
              text: 'More control than a white label, much less cost than a full licence. Run your MT5 brokerage your way.',
              href: '/pages/mt5-grey-label.html',
            },
            {
              shape: 5,
              title: 'MT4 Grey Label',
              text: 'Run MetaTrader 4 on your own dedicated server, with your own liquidity and your own rules, without buying a full licence.',
              href: '/pages/mt4-grey-label.html',
            },
          ],
        },
        {
          title: 'Solutions',
          services: [
            {
              shape: 6,
              title: 'Forex CRM',
              text: 'Manage clients, IBs, payments and compliance from one dashboard that connects directly to your MT4 and MT5 servers.',
              href: '/pages/forex-crm.html',
            },
            {
              shape: 7,
              title: 'Forex Liquidity &amp; Bridge',
              text: 'Deep, reliable liquidity and a fast bridge that connects it straight to your MT4 or MT5 server.',
              href: '/pages/forex-liquidity-bridge.html',
            },
            {
              shape: 8,
              title: 'Liquidity Provider',
              text: 'Institutional-grade pricing across forex and CFDs, with flexible terms for brokers at every stage.',
              href: '/pages/liquidity-provider.html',
            },
            {
              shape: 9,
              title: 'Mobile Trading App',
              text: 'Your own iOS and Android trading app, built under your brand, connected to your servers and ready for the App Store and Google Play.',
              href: '/pages/mobile-trading-app.html',
            },
            {
              shape: 10,
              title: 'Web Trading Platform',
              text: 'A fast, browser-based trading terminal under your brand. Nothing to download, nothing to install, and clients can trade from any device.',
              href: '/pages/web-trading-platform.html',
            },
            {
              shape: 11,
              title: 'Payment Gateway Integration',
              text: 'Accept deposits and process withdrawals through the payment methods your clients actually use, all connected to your CRM and trading platform.',
              href: '/pages/payment-gateway-integration.html',
            },
            {
              shape: 12,
              title: 'Forex PSP',
              text: 'Get access to payment service providers that actually work with forex brokers, plus merchant accounts, processing and payouts that hold up as you grow.',
              href: '/pages/forex-psp.html',
            },
            {
              shape: 13,
              title: 'FX Hosting',
              text: 'Low-latency server hosting in leading financial data centres, built to keep your trading platform fast, stable and secure around the clock.',
              href: '/pages/forex-hosting.html',
            },
            {
              shape: 14,
              title: 'PAMM &amp; MAM',
              text: 'Let skilled traders manage money for many investors at once, while you bring in more deposits, more volume and longer-staying clients.',
              href: '/pages/pamm-mam.html',
            },
            {
              shape: 15,
              title: 'Plugins',
              text: 'Add the tools your trading server is missing, from risk controls and bonuses to swap-free accounts and prop firm rules, without rebuilding your setup.',
              href: '/pages/plugins.html',
            },
            {
              shape: 16,
              title: 'Forex Signals',
              text: 'Give your clients trade ideas, market analysis and alerts inside your platform, so they stay engaged, informed and active.',
              href: '/pages/forex-signals.html',
            },
            {
              shape: 17,
              title: 'B-Book',
              text: 'Manage client flow internally with real-time risk tools, smart client profiling and automatic hedging when exposure gets too high.',
              href: '/pages/b-book.html',
            },
          ],
        },
        {
          title: 'Company Formation',
          services: [
            {
              shape: 18,
              title: 'Dubai (DFSA)',
              text: "Set up your brokerage in the DIFC, one of the world's most respected financial centres, with guidance from company formation through to full DFSA authorisation.",
              href: '/pages/company-formation-dubai-dfsa.html',
            },
            {
              shape: 19,
              title: 'Abu Dhabi (ADGM)',
              text: 'Build a regulated brokerage in Abu Dhabi Global Market (ADGM), with support from incorporation through to your Financial Services Permission.',
              href: '/pages/company-formation-abu-dhabi-adgm.html',
            },
            {
              shape: 20,
              title: 'Mauritius (FSC)',
              text: "Set up a regulated forex and CFD brokerage in Mauritius, with lower capital requirements, reasonable timelines and a licence that's recognised around the world.",
              href: '/pages/company-formation-mauritius-fsc.html',
            },
            {
              shape: 21,
              title: 'Seychelles (FSA)',
              text: 'Launch a regulated forex and CFD brokerage through one of the most widely used offshore jurisdictions, with guidance from incorporation to licence approval.',
              href: '/pages/company-formation-seychelles-fsa.html',
            },
            {
              shape: 22,
              title: 'St. Lucia (FSRA)',
              text: 'Set up an international brokerage company in Saint Lucia quickly and affordably, with the right structure for serving clients worldwide.',
              href: '/pages/company-formation-st-lucia-fsra.html',
            },
            {
              shape: 23,
              title: 'Comoros (AOFA)',
              text: 'Set up an international brokerage company in Anjouan, Comoros, with a fast application, low costs and a licence issued by the Anjouan Offshore Finance Authority.',
              href: '/pages/company-formation-comoros-aofa.html',
            },
            {
              shape: 24,
              title: 'Malaysia (LFSA)',
              text: "Set up a regulated forex and CFD brokerage in Labuan, Malaysia's international business and financial centre, under the supervision of the Labuan Financial Services…",
              href: '/pages/company-formation-malaysia-lfsa.html',
            },
            {
              shape: 25,
              title: 'UK (FCA)',
              text: "Build a brokerage regulated by one of the world's most respected financial authorities, with support from company setup through to full FCA authorisation.",
              href: '/pages/company-formation-uk-fca.html',
            },
            {
              shape: 26,
              title: 'Cyprus (CySEC)',
              text: 'Set up an EU-regulated brokerage in Cyprus and passport your services across the European Economic Area, with support from incorporation to full CySEC authorisation.',
              href: '/pages/company-formation-cyprus-cysec.html',
            },
            {
              shape: 27,
              title: 'Australia (ASIC)',
              text: "Build a brokerage under one of the world's most respected regulators, with guidance from company registration through to your Australian Financial Services Licence.",
              href: '/pages/company-formation-australia-asic.html',
            },
            {
              shape: 28,
              title: 'Belize (FSC)',
              text: "Set up an international brokerage under Belize's Financial Services Commission (formerly the IFSC), one of the longest-established offshore regulators for forex and…",
              href: '/pages/company-formation-belize-ifsc.html',
            },
            {
              shape: 29,
              title: 'Vanuatu (VFSC)',
              text: 'Launch an international brokerage with a Financial Dealers Licence from the Vanuatu Financial Services Commission, a fast, flexible and widely used offshore option.',
              href: '/pages/company-formation-vanuatu-vfsc.html',
            },
          ],
        },
        {
          title: 'Licensing &amp; Support',
          services: [
            {
              shape: 30,
              title: 'Full Licence Acquisition',
              text: 'From choosing the right jurisdiction to receiving your licence, we handle the entire process so you can focus on building your brokerage.',
              href: '/pages/full-license-acquisition.html',
            },
            {
              shape: 31,
              title: 'Advisory &amp; Consultation',
              text: 'Practical advice from people who work in the industry, covering licensing, business models, technology, liquidity, risk and growth.',
              href: '/pages/advisory-consultation.html',
            },
            {
              shape: 32,
              title: 'Licence Renewal &amp; Maintenance',
              text: 'Stay compliant, keep your licence in good standing and avoid costly regulatory problems with ongoing support from our team.',
              href: '/pages/license-renewal-maintenance.html',
            },
            {
              shape: 33,
              title: 'Broker Client Support',
              text: 'Trained, multilingual support agents who understand trading, ready to look after your clients by chat, email and phone.',
              href: '/pages/broker-client-support.html',
            },
          ],
        },
        {
          title: 'Marketing',
          services: [
            {
              shape: 34,
              title: 'Website Development',
              text: 'Fast, secure, conversion-focused websites built for forex brokers, prop firms and trading businesses, designed to turn visitors into funded clients.',
              href: '/pages/website-development.html',
            },
            {
              shape: 35,
              title: 'Logo Design',
              text: 'Distinctive, professional logos and brand identities for forex brokers, prop firms and trading businesses that want to stand out and be remembered.',
              href: '/pages/company-logo-design.html',
            },
            {
              shape: 36,
              title: 'Website SEO',
              text: 'Get found by traders searching for brokers, platforms and trading conditions, with SEO built for one of the most competitive niches online.',
              href: '/pages/website-seo.html',
            },
            {
              shape: 37,
              title: 'Social Media Management',
              text: 'Consistent, compliant and engaging social media that builds your brand, grows your community and keeps traders coming back.',
              href: '/pages/social-media-management.html',
            },
            {
              shape: 38,
              title: 'Digital Marketing',
              text: 'Data-driven campaigns that bring in registrations, deposits and active traders, built around the strict rules of financial advertising.',
              href: '/pages/digital-marketing.html',
            },
          ],
        },
      ],
    }),
    emailCta({
      title: 'Licensing Support Alongside the Technology',
      text: 'A white label is a technology solution, not a regulatory licence. Most brokers also need a suitable licence or legal structure for the markets they serve. We can guide you through jurisdiction choice and the application process, so your platform and your licence are ready at the same time.',
      eyebrow: 'Licensing',
    }),
  ],
};
