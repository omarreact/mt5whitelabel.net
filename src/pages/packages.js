'use strict';

const { pageHero, proseSplit, packageCards, addOns, tableSection, faq, cta } = require('../components');

const CONTACT = '/pages/contact-us.html';

module.exports = {
  title: 'Forex Brokerage Packages | mt5whitelabel.net',
  description:
    'Ready-made forex brokerage packages that bundle the MT5 platform, CRM, liquidity, payments, hosting and support, with licensing and marketing add-ons.',
  sections: [
    pageHero({
      eyebrow: 'Packages',
      title: 'Forex Brokerage',
      muted: 'Packages',
      lead: 'Ready-made packages that bring together the technology, licensing and support you need to launch and grow your brokerage, with flexible options at every stage.',
      buttons: [
        { label: 'Compare Packages', href: '#compare-packages' },
        { label: 'Get a Custom Quote', href: CONTACT },
      ],
      photos: [
        {
          src: '/images/banners/business-planning-desk.webp',
          alt: 'Business plan and laptop on a desk',
          width: 960,
          height: 640,
        },
        {
          src: '/images/banners/dashboard-overview-1600.webp',
          alt: 'Broker dashboard with trading volume, clients by region and active accounts',
          width: 1600,
          height: 793,
        },
      ],
    }),
    proseSplit({
      title: 'Everything You Need, Bundled the Smart Way',
      text: `<p>Buying platform, CRM, liquidity, payments and licensing from different providers takes time, costs more and leaves you managing integrations yourself. Our <strong>forex brokerage packages</strong> combine everything into one setup, so the pieces work together from day one.</p>
<p>Choose the package that fits where you are now, then upgrade as your brokerage grows.</p>`,
    }),
    packageCards({
      title: 'Choose Your Package',
      intro:
        '<p>Prices depend on your setup, markets and integrations, so every package is quoted for your business.</p>',
      packages: [
        {
          name: 'Starter',
          audience: 'New brokers, IBs launching their own brand and small prop firms',
          price: 'Price on request',
          items: [
            'MT5 white label with branded desktop, web and mobile terminals',
            "Forex CRM with trader's room and basic IB module",
            'Liquidity connection through our bridge',
            'Up to two payment gateway integrations',
            'Branded broker website (up to 10 pages)',
            'Logo and basic brand identity',
            'Shared FX hosting',
            'Standard technical support',
          ],
          button: { label: 'Get Started', href: CONTACT },
        },
        {
          name: 'Professional',
          audience: 'Growing brokers with steady client volumes who need more control',
          price: 'Price on request',
          items: [
            'MT5 or MT4 white label, or upgrade to grey label',
            'Full forex CRM with multi-level IB management and advanced reporting',
            'Multi-LP liquidity access with aggregation',
            'B-book and hybrid risk management tools',
            'Up to five payment gateway integrations',
            'Branded mobile trading app',
            'Custom website with multilingual support',
            'Dedicated VPS hosting',
            'Selected plugins, such as bonus manager and auto-rebates',
            'Priority support with a dedicated account manager',
          ],
          button: { label: 'Get Started', href: CONTACT },
        },
        {
          name: 'Enterprise',
          audience: 'Established brokers, multi-entity groups and high-volume operations',
          price: 'Custom quote',
          items: [
            'MT5 grey label with dedicated trade server',
            'Enterprise CRM with custom workflows',
            'Full liquidity and bridge setup with smart routing',
            'Advanced risk management and auto-hedging',
            'Unlimited payment integrations',
            'Branded mobile app and web trading platform',
            'PAMM, MAM and copy trading modules',
            'Dedicated servers in tier-1 data centres with disaster recovery',
            'Custom plugin development',
            '24/7 priority support',
          ],
          button: { label: 'Talk to Sales', href: CONTACT },
        },
      ],
    }),
    addOns({
      title: 'Add Licensing and Marketing',
      groups: [
        {
          title: 'Licensing Add-Ons',
          intro: '<p>Add licensing support to any package:</p>',
          items: [
            '<strong>Offshore Licence Package:</strong> company formation and licence application in jurisdictions such as Saint Lucia, Comoros, Vanuatu or Belize',
            '<strong>Mid-Tier Licence Package:</strong> Mauritius, Seychelles or Labuan licensing',
            '<strong>Tier-1 Licence Package:</strong> UK, Cyprus, Australia or UAE authorisation support',
            '<strong>Licence Maintenance:</strong> ongoing renewals, reporting and compliance support',
          ],
          note: '<p>Government fees, regulatory capital and third-party costs are charged separately.</p>',
        },
        {
          title: 'Marketing Add-Ons',
          intro: '<p>Grow your client base once you are live:</p>',
          items: [
            'SEO and content marketing',
            'Social media management',
            'Paid advertising and campaign management',
            'Affiliate and IB programme setup',
          ],
        },
      ],
    }),
    tableSection({
      title: 'Compare Packages',
      table: {
        columns: ['Starter', 'Professional', 'Enterprise'],
        rows: [
          ['Trading platform', 'MT5 white label', 'White or grey label', 'Grey label, dedicated server'],
          ['CRM', 'Standard', 'Full with multi-level IB', 'Enterprise, custom workflows'],
          ['Liquidity', 'Single connection', 'Multi-LP aggregation', 'Full bridge with smart routing'],
          ['Payment integrations', 'Up to 2', 'Up to 5', 'Unlimited'],
          ['Mobile app', 'Not included', 'Included', 'Included'],
          ['Risk tools', 'Basic', 'B-book and hybrid', 'Advanced with auto-hedging'],
          ['Hosting', 'Shared', 'Dedicated VPS', 'Dedicated servers with DR'],
          ['Support', 'Standard', 'Priority', '24/7 priority'],
        ],
      },
      outro:
        "<p><strong>Need something different?</strong> Every brokerage is different. If none of these packages fits exactly, we'll build a custom package around your business model, budget and growth plans.</p>",
    }),
    faq({
      items: [
        {
          question: 'What do forex brokerage packages include?',
          answer:
            '<strong>Forex brokerage packages</strong> combine trading platform, CRM, liquidity, payments, hosting, website and support into one setup. Licensing and marketing can be added on.',
        },
        {
          question: 'Can I upgrade later?',
          answer: 'Yes. You can move to a higher package at any time without rebuilding your setup.',
        },
        {
          question: 'Are licence costs included?',
          answer: 'Licensing support can be added, but government fees and regulatory capital are paid separately.',
        },
        {
          question: 'How long does setup take?',
          answer: 'Starter setups usually take 2 to 4 weeks. Larger packages take longer depending on integrations.',
        },
        {
          question: 'Is there a minimum contract period?',
          answer: "Contract terms depend on the package. We'll explain everything clearly before you sign.",
        },
        {
          question: 'Can I customise a package?',
          answer: 'Yes. Every package can be adjusted to fit your needs.',
        },
      ],
    }),
    cta({
      title: 'Find the Right Package for Your Brokerage',
      text: "<p>Tell us where you are and where you want to go, and we'll recommend the package that fits.</p>",
      buttons: [
        { label: 'Get a Quote', href: CONTACT },
        { label: 'Book a Consultation', href: CONTACT },
      ],
    }),
  ],
};
