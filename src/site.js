/*
 * Site-wide settings and navigation, shared by every page.
 *
 * Paths start with / and are written from the site root (/pages/about-us.html, /images/...).
 * The build rewrites them relative to each page, so the files also work when opened locally.
 */
'use strict';

const site = {
  name: 'mt5whitelabel.net',
  // Address used for canonical and social-sharing links
  url: 'https://mt5whitelabelnet.vercel.app',
  description:
    'Launch a fully branded MetaTrader 5 brokerage with a complete MT5 white label: Manager and Administrator access, liquidity, CRM, risk tools, payments and ongoing support.',
};

/*
 * Header navigation. A plain link has { label, href }. A mega menu has an id, a label, two
 * columns of entries ({ title, text, href, icon }, or { heading } for a small group label) and a
 * feature card with a photo (size is the photo's width and height in pixels, 720 if left out).
 * icon is a Lucide icon name from components/icons.js. The mobile menu lists the same entries.
 */
const navigation = [
  { label: 'About Us', href: '/pages/about-us.html' },
  {
    id: 'platforms',
    label: 'Platforms',
    columns: [
      [
        {
          title: 'MT5 White Label',
          text: 'Branded MetaTrader 5 brokerage',
          href: '/pages/mt5-white-label.html',
          icon: 'chart-candlestick',
        },
        {
          title: 'MT4 White Label',
          text: 'MetaTrader 4 under your brand',
          href: '/pages/mt4-white-label.html',
          icon: 'line-chart',
        },
      ],
      [
        {
          title: 'MT5 Grey Label',
          text: 'More control than a white label',
          href: '/pages/mt5-grey-label.html',
          icon: 'server-cog',
        },
        {
          title: 'MT4 Grey Label',
          text: 'Your own dedicated MT4 server',
          href: '/pages/mt4-grey-label.html',
          icon: 'hard-drive',
        },
      ],
    ],
    card: {
      title: 'MT5 White Label',
      text: 'Launch your own branded MetaTrader 5 brokerage in weeks.',
      href: '/pages/mt5-white-label.html',
      image: '/images/banners/menu-platforms.webp',
    },
  },
  {
    id: 'solutions',
    label: 'Solutions',
    columns: [
      [
        { title: 'Forex CRM', text: 'Clients, IBs and payments', href: '/pages/forex-crm.html', icon: 'users-2' },
        {
          title: 'Forex Liquidity & Bridge',
          text: 'Bridge to your MT4/MT5 server',
          href: '/pages/forex-liquidity-bridge.html',
          icon: 'cable',
        },
        {
          title: 'Liquidity Provider',
          text: 'Institutional-grade pricing',
          href: '/pages/liquidity-provider.html',
          icon: 'droplets',
        },
        {
          title: 'Mobile Trading App',
          text: 'Branded iOS and Android app',
          href: '/pages/mobile-trading-app.html',
          icon: 'smartphone',
        },
        {
          title: 'Web Trading Platform',
          text: 'Browser-based trading terminal',
          href: '/pages/web-trading-platform.html',
          icon: 'monitor',
        },
        {
          title: 'Payment Gateway Integration',
          text: 'Deposits and withdrawals',
          href: '/pages/payment-gateway-integration.html',
          icon: 'credit-card',
        },
      ],
      [
        { title: 'Forex PSP', text: 'Payment providers for brokers', href: '/pages/forex-psp.html', icon: 'wallet' },
        {
          title: 'FX Hosting',
          text: 'Low-latency server hosting',
          href: '/pages/forex-hosting.html',
          icon: 'database',
        },
        { title: 'PAMM & MAM', text: 'Traders manage investor funds', href: '/pages/pamm-mam.html', icon: 'pie-chart' },
        { title: 'Plugins', text: 'Extra tools for MT4 and MT5', href: '/pages/plugins.html', icon: 'puzzle' },
        {
          title: 'Forex Signals',
          text: 'Trade ideas and alerts',
          href: '/pages/forex-signals.html',
          icon: 'bell-ring',
        },
        { title: 'B-Book', text: 'In-house risk management', href: '/pages/b-book.html', icon: 'shield-half' },
      ],
    ],
    card: {
      title: 'FX Hosting',
      text: 'Low-latency server hosting in leading financial data centres.',
      href: '/pages/forex-hosting.html',
      image: '/images/banners/menu-solutions.webp',
      size: 576,
    },
  },
  {
    id: 'formation',
    label: 'Company Formation',
    columns: [
      [
        {
          title: 'Dubai (DFSA)',
          text: 'DFSA licence in the DIFC',
          href: '/pages/company-formation-dubai-dfsa.html',
          icon: 'landmark',
        },
        {
          title: 'Abu Dhabi (ADGM)',
          text: 'FSRA licence in ADGM',
          href: '/pages/company-formation-abu-dhabi-adgm.html',
          icon: 'landmark',
        },
        {
          title: 'Mauritius (FSC)',
          text: 'Investment dealer licence',
          href: '/pages/company-formation-mauritius-fsc.html',
          icon: 'landmark',
        },
        {
          title: 'Seychelles (FSA)',
          text: 'Securities dealer licence',
          href: '/pages/company-formation-seychelles-fsa.html',
          icon: 'landmark',
        },
        {
          title: 'St. Lucia (FSRA)',
          text: 'International brokerage company',
          href: '/pages/company-formation-st-lucia-fsra.html',
          icon: 'landmark',
        },
        {
          title: 'Comoros (AOFA)',
          text: 'Anjouan brokerage licence',
          href: '/pages/company-formation-comoros-aofa.html',
          icon: 'landmark',
        },
      ],
      [
        {
          title: 'Malaysia (LFSA)',
          text: 'Labuan money broking licence',
          href: '/pages/company-formation-malaysia-lfsa.html',
          icon: 'landmark',
        },
        {
          title: 'UK (FCA)',
          text: 'FCA authorisation',
          href: '/pages/company-formation-uk-fca.html',
          icon: 'landmark',
        },
        {
          title: 'Cyprus (CySEC)',
          text: 'EU-regulated CySEC licence',
          href: '/pages/company-formation-cyprus-cysec.html',
          icon: 'landmark',
        },
        {
          title: 'Australia (ASIC)',
          text: 'AFS licence from ASIC',
          href: '/pages/company-formation-australia-asic.html',
          icon: 'landmark',
        },
        {
          title: 'Belize (FSC)',
          text: 'Financial Services Commission',
          href: '/pages/company-formation-belize-ifsc.html',
          icon: 'landmark',
        },
        {
          title: 'Vanuatu (VFSC)',
          text: 'Financial dealers licence',
          href: '/pages/company-formation-vanuatu-vfsc.html',
          icon: 'landmark',
        },
      ],
    ],
    card: {
      title: 'Full Licence Acquisition',
      text: 'From choosing the right jurisdiction to receiving your licence.',
      href: '/pages/full-license-acquisition.html',
      image: '/images/banners/menu-formation.webp',
      size: 600,
    },
  },
  {
    id: 'services',
    label: 'Services',
    columns: [
      [
        {
          title: 'All Services',
          text: 'Services for forex brokers',
          href: '/pages/services.html',
          icon: 'layout-grid',
        },
        { heading: 'Licensing & Support' },
        {
          title: 'Full Licence Acquisition',
          text: 'From jurisdiction to licence',
          href: '/pages/full-license-acquisition.html',
          icon: 'file-badge-2',
        },
        {
          title: 'Advisory & Consultation',
          text: 'Licensing, models and growth',
          href: '/pages/advisory-consultation.html',
          icon: 'messages-square',
        },
        {
          title: 'Licence Renewal & Maintenance',
          text: 'Ongoing compliance support',
          href: '/pages/license-renewal-maintenance.html',
          icon: 'refresh-cw',
        },
        {
          title: 'Broker Client Support',
          text: 'Multilingual support agents',
          href: '/pages/broker-client-support.html',
          icon: 'headset',
        },
      ],
      [
        { heading: 'Marketing' },
        {
          title: 'Website Development',
          text: 'Fast, secure broker websites',
          href: '/pages/website-development.html',
          icon: 'code-xml',
        },
        {
          title: 'Logo Design',
          text: 'Logos and brand identity',
          href: '/pages/company-logo-design.html',
          icon: 'pen-tool',
        },
        { title: 'Website SEO', text: 'Get found by traders', href: '/pages/website-seo.html', icon: 'search' },
        {
          title: 'Social Media Management',
          text: 'Compliant social media',
          href: '/pages/social-media-management.html',
          icon: 'share-2',
        },
        {
          title: 'Digital Marketing',
          text: 'Data-driven ad campaigns',
          href: '/pages/digital-marketing.html',
          icon: 'megaphone',
        },
      ],
    ],
    card: {
      title: 'Advisory & Consultation',
      text: 'Practical advice from people who work in the industry.',
      href: '/pages/advisory-consultation.html',
      image: '/images/banners/menu-services.webp',
    },
  },
  { label: 'Packages', href: '/pages/packages.html' },
  { label: 'Blog', href: '/pages/blog.html' },
];
// Footer link columns
const footerColumns = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/pages/about-us.html' },
      { label: 'Services', href: '/pages/services.html' },
      { label: 'Packages', href: '/pages/packages.html' },
      { label: 'Blog', href: '/pages/blog.html' },
      { label: 'Contact Us', href: '/pages/contact-us.html' },
    ],
  },
  {
    title: 'Platforms',
    links: [
      { label: 'MT5 White Label', href: '/pages/mt5-white-label.html' },
      { label: 'MT4 White Label', href: '/pages/mt4-white-label.html' },
      { label: 'MT5 Grey Label', href: '/pages/mt5-grey-label.html' },
      { label: 'MT4 Grey Label', href: '/pages/mt4-grey-label.html' },
    ],
  },
  {
    title: 'Licensing & Support',
    links: [
      { label: 'Full Licence Acquisition', href: '/pages/full-license-acquisition.html' },
      { label: 'Advisory & Consultation', href: '/pages/advisory-consultation.html' },
      { label: 'Licence Renewal & Maintenance', href: '/pages/license-renewal-maintenance.html' },
      { label: 'Broker Client Support', href: '/pages/broker-client-support.html' },
    ],
  },
];

// Links in the footer's bottom row
const legalLinks = [
  { label: 'Privacy Policy', href: '/pages/privacy-policy.html' },
  { label: 'Terms and Conditions', href: '/pages/terms-and-conditions.html' },
  { label: 'Cookie Policy', href: '/pages/cookie-policy.html' },
  { label: 'Risk Disclosure', href: '/pages/risk-disclosure.html' },
];

module.exports = { site, navigation, footerColumns, legalLinks };
