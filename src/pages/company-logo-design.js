'use strict';

const { pageHero, proseSplit, cardSteps, mediaSplit, faq, cta } = require('../components');

module.exports = {
  title: 'Forex Logo Design and Brand Identity | mt5whitelabel.net',
  description:
    'Distinctive, professional logos and brand identities for forex brokers, prop firms and trading businesses that want to stand out and be remembered.',
  shareTitle: 'Forex Logo Design and Brand Identity',
  sections: [
    pageHero({
      eyebrow: 'Logo Design',
      title: 'Forex Logo Design and Brand Identity',
      lead: 'Distinctive, professional logos and brand identities for forex brokers, prop firms and trading businesses that want to stand out and be remembered.',
      buttons: [
        { label: 'Start Your Logo Project', href: '/pages/contact-us.html' },
        { label: 'See Pricing', href: '/pages/contact-us.html' },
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
      title: 'Your Logo Is the First Thing Traders Remember',
      text: `<p>Look at the brokers people trust most and you'll notice something. Their brands feel solid, simple and consistent. A strong logo doesn't sell accounts on its own, but a weak one makes a brokerage feel small, temporary or unsafe, and that's not a feeling you want traders to have before they deposit.</p>
<p>Our <strong>forex logo design</strong> service creates brand marks that look credible, work across every platform and give your brokerage a clear identity from day one.</p>`,
    }),
    cardSteps({
      title: 'What We Design',
      eyebrow: 'Highlights',
      cards: [
        {
          shape: 18,
          title: 'Logo Design',
          text: 'Original logo concepts created specifically for your brand, not adapted from templates.',
        },
        {
          shape: 19,
          title: 'Brand Identity',
          text: 'Colour palette, typography and visual style that carry your brand across everything you produce.',
        },
        {
          shape: 20,
          title: 'Brand Guidelines',
          text: 'A simple guide that shows your team and partners how to use your logo and brand correctly.',
        },
        {
          shape: 21,
          title: 'Platform Branding',
          text: 'Logo versions and icons sized for MT4, MT5, web trader, mobile apps and app stores.',
        },
        {
          shape: 22,
          title: 'Marketing Assets',
          text: 'Social media profile images, banners, email headers, business cards and presentation templates.',
        },
        {
          shape: 23,
          title: 'Rebranding',
          text: 'A refreshed identity for existing brokers that have outgrown their original look.',
        },
      ],
    }),
    mediaSplit({
      title: 'What Makes a Good Forex Logo',
      items: [
        '<strong>Simple.</strong> Easy to recognise at a glance, even at small sizes.',
        '<strong>Trustworthy.</strong> Feels stable and professional, not flashy or gimmicky.',
        '<strong>Versatile.</strong> Works in colour, black and white, on light and dark backgrounds.',
        '<strong>Scalable.</strong> Looks sharp on a mobile app icon and a trade show banner alike.',
        "<strong>Distinctive.</strong> Doesn't look like a dozen other brokers using the same chart arrow.",
        '<strong>Timeless.</strong> Avoids trends that will look dated in two years.',
      ],
    }),
    cardSteps({
      title: 'Our Design Process',
      badge: '<strong>Typical timeline: 2 to 4 weeks.</strong>',
      cards: [
        {
          title: 'Brand Brief',
          text: 'We learn about your brokerage, target clients, competitors and the personality you want your brand to have.',
        },
        { title: 'Research', text: 'We review the market so your logo stands apart from competitors.' },
        {
          title: 'Concepts',
          text: 'You receive several original logo concepts, each with a different creative direction.',
        },
        { title: 'Refinement', text: 'We refine your chosen concept based on your feedback.' },
        { title: 'Brand Identity', text: 'We build your colours, fonts and supporting visual elements.' },
        {
          title: 'Final Delivery',
          text: 'You receive all logo files in every format you need, plus brand guidelines.',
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
      title: 'What You Receive',
      items: [
        'Full-colour, monochrome and reversed logo versions',
        'Vector files for print and high-resolution files for web',
        'Favicons and app icons',
        'Social media profile and cover images',
        'Colour codes and font details',
        'Brand guidelines document',
        'Full ownership of your final logo',
      ],
    }),
    proseSplit({
      title: "Who It's For",
      text: `<ul><li><strong>New brokers</strong> launching their first brand</li><li><strong>Prop firms</strong> building a recognisable name with traders</li><li><strong>White label brokers</strong> who want to stand out from others on the same technology</li><li><strong>Established brokers</strong> ready for a rebrand</li><li><strong>IBs and partners</strong> building their own branded businesses</li></ul>`,
      tinted: true,
    }),
    faq({
      items: [
        {
          question: 'What is included in forex logo design?',
          answer: `<strong>Forex logo design</strong> includes original logo concepts, revisions, final files in every format, and optional brand identity elements like colours, fonts and guidelines.`,
        },
        { question: 'Will I own the logo?', answer: 'Yes. Once the project is complete, you own your final logo.' },
        {
          question: 'How many concepts will I see?',
          answer: "You'll receive several original concepts to choose from, then we refine your favourite.",
        },
        {
          question: 'Can you design app icons too?',
          answer: 'Yes. We prepare icon versions for mobile apps, trading platforms and app stores.',
        },
        {
          question: 'Do you check if the logo is unique?',
          answer:
            'We design every logo from scratch and review the market for obvious similarities. For full protection, we recommend a trademark search with a legal professional.',
        },
        {
          question: 'How much does it cost?',
          answer: 'Pricing depends on whether you need a logo only or a full brand identity. Contact us for a quote.',
        },
      ],
    }),
    cta({
      title: 'Give Your Brokerage a Brand Worth Remembering',
      text: `<p>A strong brand helps traders trust you before they've read a single page. Talk to us about a logo and identity built for the long term.</p>`,
      buttons: [
        { label: 'Start Your Project', href: '/pages/contact-us.html' },
        { label: 'Contact Us', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
