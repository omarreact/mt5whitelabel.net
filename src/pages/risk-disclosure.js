'use strict';

const { legalPage } = require('../components');

module.exports = {
  title: 'Risk Disclosure | mt5whitelabel.net',
  description:
    'Important information about the risks of leveraged trading, running a brokerage and relying on trading technology.',
  sections: legalPage({
    title: 'Risk Disclosure',
    updated: '2026-12-04',
    text: `
<h2>Introduction</h2>
<p>This Risk Disclosure applies to the website mt5whitelabel.net (the "Website") and the services provided by MT5 White Label ("we", "us" or "our"). Please read it carefully before using our Website or services.</p>
<h2>We Are a Technology and Services Provider</h2>
<p>We provide technology, consulting, licensing support and related services to businesses in the financial services industry. We are not a broker, dealer, bank, investment firm or financial adviser. We do not:</p>
<ul>
<li>Accept deposits from or open trading accounts for retail traders</li>
<li>Execute trades on behalf of any person</li>
<li>Provide investment, financial, legal or tax advice</li>
<li>Recommend any financial product, strategy or trade</li>
</ul>
<p>Nothing on the Website should be taken as an offer or solicitation to buy or sell any financial instrument.</p>
<h2>Risks of Trading Leveraged Products</h2>
<p>Forex, CFDs and other leveraged products carry a high level of risk and may not be suitable for everyone. Leverage can work against traders as well as for them. Traders can lose money quickly, and in some cases may lose more than their initial deposit where negative balance protection does not apply. Past performance is not a reliable indicator of future results.</p>
<p>Businesses that offer these products to their clients must provide their own appropriate risk warnings in line with the rules of their regulator.</p>
<h2>Business and Regulatory Risks</h2>
<p>Starting and running a brokerage or financial services business involves significant risks, including:</p>
<ul>
<li><strong>Regulatory risk.</strong> Licensing applications may be refused, delayed or approved with conditions. Laws and regulations can change, sometimes with little notice.</li>
<li><strong>Licence risk.</strong> Regulators may suspend, restrict or cancel licences for non-compliance.</li>
<li><strong>Banking and payment risk.</strong> Banks and payment providers may decline or close accounts for financial services businesses.</li>
<li><strong>Market risk.</strong> Market volatility can affect revenues, especially for firms taking principal risk.</li>
<li><strong>Counterparty risk.</strong> Liquidity providers, payment processors and other partners may fail or stop providing services.</li>
<li><strong>Operational risk.</strong> Systems, processes and people can fail, leading to losses or regulatory breaches.</li>
<li><strong>Reputational risk.</strong> Complaints, disputes or negative publicity can damage your business.</li>
</ul>
<p>We do not guarantee any business outcome, licence approval, revenue, client numbers or profitability.</p>
<h2>Technology Risks</h2>
<p>Trading platforms, CRMs, bridges, hosting and other technology can be affected by:</p>
<ul>
<li>Hardware or software failures</li>
<li>Internet or connectivity outages</li>
<li>Cyber attacks, including DDoS attacks and data breaches</li>
<li>Errors or delays in price feeds or order execution</li>
<li>Third-party vendor outages or changes</li>
</ul>
<p>We take reasonable steps to reduce these risks, but no system is completely free from disruption.</p>
<h2>Information on the Website</h2>
<p>Content on the Website, including articles, guides and jurisdiction pages, is provided for general information only. Regulatory requirements, capital levels, timelines and costs can change and may vary by situation. You should always check current requirements with the relevant regulator and seek independent legal, tax and financial advice before making decisions.</p>
<h2>Jurisdictional Restrictions</h2>
<p>Our services may not be available in all countries. It is your responsibility to make sure your use of our services, and your own business activities, comply with the laws of every jurisdiction where you operate or market your services.</p>
<h2>Your Responsibility</h2>
<p>By using our services, you acknowledge that:</p>
<ul>
<li>You understand the risks described in this disclosure</li>
<li>You are responsible for your own business decisions and regulatory compliance</li>
<li>You will seek independent professional advice where appropriate</li>
</ul>
<h2>Contact Us</h2>
<p>If you have any questions about this Risk Disclosure, please get in touch through our <a href="/pages/contact-us.html">contact page</a>.</p>
`,
  }),
};
