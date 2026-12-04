'use strict';

const { pageHero, proseSplit, mediaSplit, cardGrid, cardSteps, faq, cta } = require('../components');

module.exports = {
  title: 'Social Media Management for Brokers | mt5whitelabel.net',
  description:
    'Consistent, compliant and engaging social media that builds your brand, grows your community and keeps traders coming back.',
  shareTitle: 'Social Media Management for Forex Brokers',
  sections: [
    pageHero({
      eyebrow: 'Social Media Management',
      muted: 'for Forex Brokers',
      title: 'Social Media Management',
      lead: 'Consistent, compliant and engaging social media that builds your brand, grows your community and keeps traders coming back.',
      buttons: [
        { label: 'Get a Social Media Plan', href: '/pages/contact-us.html' },
        { label: 'Talk to Our Team', href: '/pages/contact-us.html' },
      ],
      photos: [
        {
          src: '/images/banners/data-center-servers.webp',
          alt: 'Rows of servers in a data centre',
          width: 874,
          height: 576,
        },
        {
          src: '/images/banners/mobile-trading-app.webp',
          alt: 'Smartphone showing a finance app',
          width: 641,
          height: 641,
        },
      ],
    }),
    proseSplit({
      title: 'Traders Spend Hours on Social Media Every Day',
      text: `<p>Traders talk about markets on X, watch analysis on YouTube, swap ideas on Telegram and scroll through Instagram between trades. If your brokerage isn't active and visible in those spaces, you're missing chances to build trust and stay top of mind.</p>
<p>Our <strong>forex social media management</strong> service keeps your channels active, professional and on-brand. We create content traders actually want to see, manage your community and make sure everything stays within your regulator's marketing rules.</p>`,
    }),
    mediaSplit({
      title: 'Platforms We Manage',
      items: [
        '<strong>Instagram</strong> for visual market updates, education and brand content',
        '<strong>Facebook</strong> for community building and announcements',
        '<strong>X (Twitter)</strong> for fast market commentary and news',
        '<strong>LinkedIn</strong> for corporate news, partnerships and B2B audiences',
        '<strong>YouTube</strong> for tutorials, webinars and market analysis',
        `<strong>Telegram</strong> for channels and communities, especially in Asia, the Middle East and Africa`,
        '<strong>TikTok</strong> for short educational content, where permitted',
      ],
    }),
    cardGrid({
      title: "What's Included",
      cols: 4,
      cards: [
        {
          shape: 12,
          title: 'Content Strategy',
          text: 'A clear plan for what to post, where and how often, based on your audience and goals.',
        },
        {
          shape: 13,
          title: 'Content Creation',
          text: 'Market updates, educational posts, trading tips, platform tutorials, promotions and brand stories, with professional design.',
        },
        {
          shape: 14,
          title: 'Video Content',
          text: 'Short-form videos, reels and explainer clips that hold attention.',
        },
        {
          shape: 15,
          title: 'Content Calendar',
          text: 'A monthly calendar you can review and approve before anything goes live.',
        },
        {
          shape: 16,
          title: 'Community Management',
          text: 'Replying to comments and messages, moderating discussions and handling basic client questions.',
        },
        {
          shape: 17,
          title: 'Campaign Support',
          text: 'Social content for product launches, promotions, webinars and events.',
        },
        {
          shape: 18,
          title: 'Compliance Review',
          text: 'Every post includes appropriate risk warnings and follows the rules of your licence.',
        },
        {
          shape: 19,
          title: 'Reporting',
          text: 'Monthly reports on reach, engagement, follower growth and traffic to your website.',
        },
      ],
    }),
    mediaSplit({
      photo: {
        src: '/images/banners/city-skyline.webp',
        alt: 'City skyline with a business district',
        width: 666,
        height: 666,
      },
      title: 'Content That Works for Brokers',
      items: [
        'Daily or weekly market outlooks',
        'Economic calendar highlights',
        'Beginner trading education',
        'Platform tips and how-tos',
        'Behind-the-scenes and team content',
        'Client support reminders and announcements',
        'Partner and IB programme promotions',
      ],
    }),
    cardSteps({
      title: 'Our Process',
      cards: [
        { title: 'Audit and Goals', text: 'We review your current channels, competitors and objectives.' },
        { title: 'Strategy', text: 'We set your tone, content pillars, posting schedule and platform priorities.' },
        { title: 'Content Production', text: 'We create a month of content for your review.' },
        { title: 'Approval', text: 'You or your compliance team approve the calendar.' },
        { title: 'Publishing and Engagement', text: 'We publish, monitor and engage with your audience every day.' },
        { title: 'Review and Improve', text: "Monthly reports show what's working, and we adjust as we go." },
      ],
    }),
    faq({
      items: [
        {
          question: 'What does forex social media management include?',
          answer: `<strong>Forex social media management</strong> includes strategy, content creation, design, video, publishing, community management, compliance review and reporting across your social channels.`,
        },
        {
          question: 'Do you post market analysis?',
          answer: 'Yes. We create market updates and commentary, clearly labelled as information rather than advice.',
        },
        {
          question: 'Can I approve posts before they go live?',
          answer: "Yes. Every month's content is shared for approval before publishing.",
        },
        {
          question: 'Do you manage Telegram channels?',
          answer:
            'Yes. Telegram is a key platform for many brokers, and we can manage it alongside your other channels.',
        },
        {
          question: 'Do you handle paid social ads?',
          answer:
            "Yes, through our digital marketing service, subject to each platform's rules for financial services.",
        },
        {
          question: 'How much does it cost?',
          answer:
            'Pricing depends on the number of platforms, posting frequency and content types. Contact us for a quote.',
        },
      ],
    }),
    cta({
      title: 'Build a Brand Traders Follow',
      text: `<p>Consistent, valuable content turns followers into clients and clients into advocates. Talk to us about a social media plan that fits your brokerage.</p>`,
      buttons: [
        { label: 'Get Started', href: '/pages/contact-us.html' },
        { label: 'Contact Us', href: '/pages/contact-us.html' },
      ],
    }),
  ],
};
