import { useState } from 'react'

const faqItems = [
  {
    question: 'Do I need to change my POS or software?',
    answer:
      'Usually not. Our first choice is always to use what you already have. If a change would clearly save you money or time, we’ll explain why and let you decide.',
  },
  {
    question: 'How much of my time will this take?',
    answer:
      'We usually need a 60–90 minute discovery session and 1–2 shorter check-ins. We try to do the heavy lifting behind the scenes so you can keep running your business.',
  },
  {
    question: "What if I'm not ‘techy’?",
    answer:
      "Most of our clients don’t consider themselves technical. We design everything with clear names, simple views and a short written playbook you can revisit anytime.",
  },
  {
    question: 'Can you work with my accountant or bookkeeper?',
    answer:
      'Yes. We’re happy to coordinate with your accountant or bookkeeper so that reports and dashboards match how you already look at your numbers.',
  },
  {
    question: 'Is there any long-term contract?',
    answer:
      'The initial setup is a one-time project. Ongoing support is optional and month-to-month — you can pause or stop anytime.',
  },
]

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState(0)

  const handleNavLinkClick = () => {
    setIsMenuOpen(false)
  }

  const handleFaqClick = (index) => {
    setOpenFaqIndex((current) => (current === index ? -1 : index))
  }

  const handleContactSubmit = (event) => {
    event.preventDefault()
    // For now, just prevent reload. You can hook this to an API later.
  }

  return (
    <div className="page">
      {/* Navigation */}
      <header className="nav">
        <div className="container nav-inner">
          <a href="#hero" className="nav-logo" onClick={handleNavLinkClick}>
            <div className="nav-logo-main">The LBE</div>
            <div className="nav-logo-sub">Local Business Enablement</div>
          </a>

          <nav className="nav-links-desktop">
            <a href="#how-it-works" className="nav-link">
              How it works
            </a>
            <a href="#system" className="nav-link">
              What we build
            </a>
            <a href="#pricing" className="nav-link">
              Pricing
            </a>
            <a href="#about" className="nav-link">
              About
            </a>
            <a href="#faq" className="nav-link">
              FAQ
            </a>
          </nav>

          <div className="nav-actions-desktop">
            <a href="tel:14035550123" className="btn btn-secondary nav-call">
              Call us: (403) 555-0123
            </a>
            <a href="#contact" className="btn btn-primary nav-cta">
              Book a Free Smart Checkup
            </a>
          </div>

          <button
            type="button"
            className="nav-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="nav-toggle-line" />
            <span className="nav-toggle-line" />
            <span className="nav-toggle-line" />
          </button>
        </div>

        <div className={`nav-mobile-menu ${isMenuOpen ? 'is-open' : ''}`}>
          <nav className="nav-mobile-links">
            <a
              href="#how-it-works"
              className="nav-link"
              onClick={handleNavLinkClick}
            >
              How it works
            </a>
            <a
              href="#system"
              className="nav-link"
              onClick={handleNavLinkClick}
            >
              What we build
            </a>
            <a
              href="#pricing"
              className="nav-link"
              onClick={handleNavLinkClick}
            >
              Pricing
            </a>
            <a href="#about" className="nav-link" onClick={handleNavLinkClick}>
              About
            </a>
            <a href="#faq" className="nav-link" onClick={handleNavLinkClick}>
              FAQ
            </a>
          </nav>
          <div className="nav-mobile-actions">
            <a href="tel:14035550123" className="btn btn-secondary nav-call">
              Call us: (403) 555-0123
            </a>
            <a
              href="#contact"
              className="btn btn-primary nav-cta"
              onClick={handleNavLinkClick}
            >
              Book a Free Smart Checkup
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="hero" className="section section-hero">
          <div className="container hero-inner">
            <div className="hero-text">
              <div className="eyebrow">CALGARY • LOCAL BUSINESS SYSTEMS</div>
              <h1 className="hero-title">
                Turn your POS into a smart business system.
              </h1>
              <p className="hero-subtitle">
                LBE helps cafés, salons, shops and local services in Calgary
                turn their POS, email and spreadsheets into one simple system
                that keeps customers coming back and your numbers clear.
              </p>
              <div className="hero-buttons">
                <a href="#contact" className="btn btn-primary">
                  Book a Free Smart Checkup
                </a>
                <a href="#how-it-works" className="btn btn-ghost">
                  See how it works
                </a>
              </div>
              <p className="hero-trust">
                In-person setup within Calgary. No new software to learn, we use
                what you already have.
              </p>
            </div>

            <div className="hero-visual">
              <div className="hero-card">
                <div className="hero-card-header">
                  <div className="hero-card-title">Today at a glance</div>
                  <div className="hero-card-date">Tue, Mar 12</div>
                </div>

                <div className="hero-metrics-row">
                  <div className="hero-metric-card">
                    <div className="hero-metric-label">Sales today</div>
                    <div className="hero-metric-value">$4,320</div>
                    <div className="hero-metric-change hero-metric-change-positive">
                      +18% vs last week
                    </div>
                  </div>
                  <div className="hero-metric-card">
                    <div className="hero-metric-label">Returning customers</div>
                    <div className="hero-metric-value">42%</div>
                    <div className="hero-metric-change hero-metric-change-positive">
                      steady growth
                    </div>
                  </div>
                </div>

                <div className="hero-chart">
                  <div className="hero-chart-bars">
                    <div className="hero-chart-bar hero-chart-bar-1" />
                    <div className="hero-chart-bar hero-chart-bar-2" />
                    <div className="hero-chart-bar hero-chart-bar-3" />
                    <div className="hero-chart-bar hero-chart-bar-4" />
                    <div className="hero-chart-bar hero-chart-bar-5" />
                    <div className="hero-chart-bar hero-chart-bar-6" />
                    <div className="hero-chart-bar hero-chart-bar-7" />
                  </div>
                  <div className="hero-chart-labels">
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                    <span>Sun</span>
                  </div>
                </div>

                <div className="hero-card-footer">
                  <div className="hero-card-footer-dot" />
                  <div className="hero-card-footer-text">
                    Next: Review requests sent at 7:00 pm
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section id="trust" className="section section-trust">
          <div className="container trust-inner">
            <p className="trust-text">
              Built for owner-operated cafés, salons, shops and local services
              in Calgary.
            </p>
            <div className="trust-chips">
              <span className="chip">Cafés &amp; Restaurants</span>
              <span className="chip">Salons &amp; Wellness</span>
              <span className="chip">Retail &amp; Local Shops</span>
            </div>
          </div>
        </section>

        {/* Problem / Pain vs Dream */}
        <section id="problem" className="section section-problem">
          <div className="container split">
            <div className="split-column">
              <h2 className="section-title">
                When your tools don’t talk to each other
              </h2>
              <p className="section-body">
                Most local businesses already have a POS, some kind of email
                tool and a pile of spreadsheets. But nothing fits together, so
                the owner is stuck in the middle.
              </p>
              <ul className="list list-bad">
                <li>
                  No single customer list — emails are scattered and review
                  requests are manual.
                </li>
                <li>
                  You don’t know which products or services drive profit, only
                  sales.
                </li>
                <li>
                  Marketing is random: posts, discounts and campaigns with no
                  clear outcome.
                </li>
                <li>
                  Everyone asks you for answers because nothing is written down
                  or tracked.
                </li>
              </ul>
            </div>

            <div className="split-column">
              <h2 className="section-title">
                When everything finally works together
              </h2>
              <p className="section-body">
                In two weeks, we turn your existing tools into one simple system
                that tracks customers, sends follow-ups, and shows you what’s
                working — without adding more complexity.
              </p>
              <ul className="list list-good">
                <li>
                  One place to see your customers, visits and spending patterns.
                </li>
                <li>
                  Automatic review, birthday and win-back emails — no
                  remembering required.
                </li>
                <li>
                  Clear dashboards: daily sales, top products, and trends vs
                  last week/month.
                </li>
                <li>
                  Tidy operations board so your team knows what to do and when.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* What we build / Smart Business System */}
        <section id="system" className="section section-system">
          <div className="container">
            <div className="section-header section-header-centered">
              <div className="eyebrow">THE SMART BUSINESS SYSTEM</div>
              <h2 className="section-title">
                What we set up for you in 2 weeks
              </h2>
              <p className="section-body section-body-centered">
                We don’t sell you another app. We organize the tools you already
                use into a system that quietly runs in the background while you
                run your business.
              </p>
            </div>

            <div className="grid grid-2">
              <div className="card card-system">
                <div className="card-icon card-icon-people" />
                <h3 className="card-title">Customer &amp; Marketing Hub</h3>
                <p className="card-body">
                  Turn your POS data into a living customer list with simple,
                  automated follow-ups.
                </p>
                <ul className="list list-tight">
                  <li>
                    Set up or clean your customer list (from POS exports or
                    email signups).
                  </li>
                  <li>
                    Segment customers (new, regular, high-value, at-risk).
                  </li>
                  <li>
                    Automated emails: welcome, birthdays, review requests,
                    win-backs.
                  </li>
                </ul>
              </div>

              <div className="card card-system">
                <div className="card-icon card-icon-chart" />
                <h3 className="card-title">Smart Dashboard</h3>
                <p className="card-body">
                  See your numbers in one simple, owner-friendly dashboard.
                </p>
                <ul className="list list-tight">
                  <li>Daily and weekly sales with trend vs last period.</li>
                  <li>Top products/services and categories.</li>
                  <li>
                    Simple KPIs: average ticket, visit frequency, repeat rate.
                  </li>
                </ul>
              </div>

              <div className="card card-system">
                <div className="card-icon card-icon-pin" />
                <h3 className="card-title">Local Visibility &amp; Reviews</h3>
                <p className="card-body">
                  Make it easy for happy customers to find you and talk about
                  you.
                </p>
                <ul className="list list-tight">
                  <li>
                    Optimize your Google Business profile (photos, copy, hours,
                    categories).
                  </li>
                  <li>Automated review request flows after visits.</li>
                  <li>
                    Simple landing page or link-in-bio page for your key
                    offers.
                  </li>
                </ul>
              </div>

              <div className="card card-system">
                <div className="card-icon card-icon-checklist" />
                <h3 className="card-title">Operations Organizer</h3>
                <p className="card-body">
                  Put your recurring tasks, suppliers and checklists in one
                  place.
                </p>
                <ul className="list list-tight">
                  <li>Task boards for daily, weekly and monthly routines.</li>
                  <li>Supplier &amp; inventory reminders so nothing falls through.</li>
                  <li>
                    Optional staff view so the team knows what’s next.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="section section-how">
          <div className="container">
            <div className="section-header section-header-centered">
              <div className="eyebrow">HOW IT WORKS</div>
              <h2 className="section-title">
                From chaos to clarity in 3 steps
              </h2>
              <p className="section-body section-body-centered">
                We start with what you already have. Then we plan, build and
                train you and your team — usually in about two weeks.
              </p>
            </div>

            <div className="grid grid-steps">
              <div className="card card-step">
                <div className="step-badge">1</div>
                <div className="card-step-body">
                  <h3 className="card-title">Discover &amp; Map</h3>
                  <p className="card-body">
                    We visit your business or meet on video, list your current
                    tools (POS, spreadsheets, email, booking apps), and map the
                    flows from customer walk-in to repeat visit.
                  </p>
                </div>
              </div>

              <div className="card card-step">
                <div className="step-badge">2</div>
                <div className="card-step-body">
                  <h3 className="card-title">Build &amp; Connect</h3>
                  <p className="card-body">
                    We set up your CRM, dashboards, automations and operations
                    board. Whenever possible, we connect directly to your POS
                    exports so you don’t have to rebuild everything.
                  </p>
                </div>
              </div>

              <div className="card card-step">
                <div className="step-badge">3</div>
                <div className="card-step-body">
                  <h3 className="card-title">Train &amp; Support</h3>
                  <p className="card-body">
                    We walk you and your key staff through the system, give you
                    a simple playbook, and stay available for questions.
                    Optional monthly support keeps dashboards and campaigns
                    fresh.
                  </p>
                </div>
              </div>
            </div>

            <div className="how-cta">
              <p className="section-body section-body-centered">
                Ready to see what this would look like for your business?
              </p>
              <a href="#contact" className="btn btn-primary">
                Book a Free Smart Checkup
              </a>
            </div>
          </div>
        </section>

        {/* Results */}
        <section id="results" className="section section-results">
          <div className="container split">
            <div className="split-column">
              <div className="eyebrow">RESULTS THAT MATTER</div>
              <h2 className="section-title">
                From guesswork to measurable wins
              </h2>
              <p className="section-body">
                Every business is different, but the patterns are similar:
                owners get more clarity, more repeat customers and more control
                of their time.
              </p>
            </div>

            <div className="split-column results-metrics">
              <div className="card card-metric">
                <div className="card-metric-header">
                  <span className="metric-dot" />
                  <span className="metric-label">Repeat visits</span>
                </div>
                <div className="metric-value">+15–30%</div>
                <p className="metric-text">
                  Typical increase in repeat visits after setting up customer
                  segments and review/request flows.
                </p>
              </div>

              <div className="card card-metric">
                <div className="card-metric-header">
                  <span className="metric-dot" />
                  <span className="metric-label">Owner time saved</span>
                </div>
                <div className="metric-value">3–5 hrs/week</div>
                <p className="metric-text">
                  Fewer manual reports, fewer “what’s going on?” questions from
                  the team.
                </p>
              </div>

              <div className="card card-metric">
                <div className="card-metric-header">
                  <span className="metric-dot" />
                  <span className="metric-label">Clear dashboards</span>
                </div>
                <div className="metric-value">1 login</div>
                <p className="metric-text">
                  Sales, customers and tasks in one place instead of digging
                  through tools.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="section section-pricing">
          <div className="container">
            <div className="section-header section-header-centered">
              <div className="eyebrow">PRICING</div>
              <h2 className="section-title">
                Transparent pricing, built for owner-operated businesses
              </h2>
              <p className="section-body section-body-centered">
                Most projects start around $2,500 for a full Smart Business
                System setup. We’ll confirm the exact scope during your free
                Smart Checkup.
              </p>
            </div>

            <div className="grid grid-pricing">
              <div className="card card-pricing card-pricing-primary">
                <div className="pricing-tag">Most popular</div>
                <h3 className="card-title">Smart Business System</h3>
                <div className="pricing-price">From $2,500 one-time</div>
                <div className="pricing-note">Typical setup in 10–14 days</div>
                <ul className="list list-tight">
                  <li>Customer &amp; Marketing Hub</li>
                  <li>Smart Dashboard</li>
                  <li>Local Visibility &amp; Reviews</li>
                  <li>Operations Organizer board</li>
                  <li>On-site or virtual training</li>
                </ul>
                <a href="#contact" className="btn btn-primary pricing-cta">
                  Book a Free Smart Checkup
                </a>
                <p className="pricing-subtext">
                  We’ll review your tools and give you a clear scope and quote.
                </p>
              </div>

              <div className="card card-pricing">
                <h3 className="card-title">Ongoing Support</h3>
                <div className="pricing-price">From $150/month</div>
                <div className="pricing-note">Optional, month-to-month</div>
                <ul className="list list-tight">
                  <li>Monthly dashboard review and tweaks</li>
                  <li>Campaign refreshes and seasonal ideas</li>
                  <li>Priority support for questions and changes</li>
                  <li>Quarterly strategy check-in</li>
                </ul>
                <a href="#contact" className="btn btn-secondary pricing-cta">
                  Talk about support
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section section-about">
          <div className="container split">
            <div className="split-column">
              <div className="eyebrow">ABOUT LBE</div>
              <h2 className="section-title">Local, technical and on your side</h2>
              <p className="section-body">
                LBE is a Calgary-based team that sits between your POS provider,
                your marketing and your operations. We don’t answer to a
                software vendor — we answer to you.
              </p>
              <ul className="list list-good">
                <li>
                  We speak both business and tech, so you don’t have to
                  translate.
                </li>
                <li>
                  We prefer simple, stable tools over shiny new distractions.
                </li>
                <li>
                  We measure success in repeat visits, clear numbers and calmer
                  owners.
                </li>
              </ul>
            </div>

            <div className="split-column about-team">
              <div className="card card-team">
                <div className="team-avatar">E</div>
                <div className="team-body">
                  <div className="team-name">
                    Elnar Mammadli — Founder &amp; CEO
                  </div>
                  <p className="team-text">
                    Strategy, sales and partnerships. Your main point of contact
                    for scoping and planning.
                  </p>
                </div>
              </div>

              <div className="card card-team">
                <div className="team-avatar">R</div>
                <div className="team-body">
                  <div className="team-name">
                    Rashad Bayramov — Technical Lead
                  </div>
                  <p className="team-text">
                    Designs your dashboards, automations and integrations so
                    everything works together.
                  </p>
                </div>
              </div>

              <div className="card card-team">
                <div className="team-avatar">J</div>
                <div className="team-body">
                  <div className="team-name">Jyul H. — Client Operations</div>
                  <p className="team-text">
                    Keeps your project on track and turns technical work into
                    simple checklists and training.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="section section-testimonials">
          <div className="container">
            <div className="section-header section-header-centered">
              <div className="eyebrow">WHAT OWNERS SAY</div>
              <h2 className="section-title">
                Built for people who don’t have time for more tools
              </h2>
              <p className="section-body section-body-centered">
                Our best clients are busy owners who just want things to work.
                Here’s how they describe the change.
              </p>
            </div>

            <div className="grid grid-testimonials">
              <div className="card card-testimonial">
                <div className="testimonial-quote-mark">“</div>
                <p className="testimonial-text">
                  Before LBE, I had three different reports and no idea what
                  they meant. Now I open one dashboard and I know if it was a
                  good day.
                </p>
                <div className="testimonial-meta">
                  <div className="testimonial-name">Sarah K.</div>
                  <div className="testimonial-role">
                    Owner, neighbourhood café
                  </div>
                </div>
              </div>

              <div className="card card-testimonial">
                <div className="testimonial-quote-mark">“</div>
                <p className="testimonial-text">
                  They didn’t try to sell us a new system. They organized what
                  we already had and showed our team how to actually use it.
                </p>
                <div className="testimonial-meta">
                  <div className="testimonial-name">Michael L.</div>
                  <div className="testimonial-role">
                    Owner, hair &amp; beauty studio
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section section-faq">
          <div className="container">
            <div className="section-header section-header-centered">
              <div className="eyebrow">FAQ</div>
              <h2 className="section-title">Questions local owners often ask</h2>
              <p className="section-body section-body-centered">
                If you don’t see your question here, just mention it when you
                book your Smart Checkup.
              </p>
            </div>

            <div className="faq-list">
              {faqItems.map((item, index) => (
                <div
                  key={item.question}
                  className={`faq-item ${
                    openFaqIndex === index ? 'is-open' : ''
                  }`}
                >
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => handleFaqClick(index)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-icon">
                      {openFaqIndex === index ? '−' : '+'}
                    </span>
                  </button>
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact / Final CTA */}
        <section id="contact" className="section section-contact">
          <div className="container contact-inner">
            <div className="section-header section-header-centered contact-header">
              <div className="eyebrow eyebrow-on-dark">GET STARTED</div>
              <h2 className="section-title section-title-on-dark">
                Book your free Smart Checkup
              </h2>
              <p className="section-body section-body-centered section-body-on-dark">
                We’ll visit your business or meet online, review your tools and
                show you what a Smart Business System could look like — with a
                clear scope, timeline and quote.
              </p>
            </div>

            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="contact-field">
                <label htmlFor="name">Your name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Jane Doe"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="business">Business name</label>
                <input
                  id="business"
                  name="business"
                  type="text"
                  placeholder="Neighbourhood Café"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="phone">Phone number</label>
                <input
                  id="phone"
                  name="phone"
                  type="text"
                  placeholder="(403) 555-0123"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="businessType">
                  What kind of business do you run?
                </label>
                <input
                  id="businessType"
                  name="businessType"
                  type="text"
                  placeholder="Café, salon, shop…"
                />
              </div>

              <div className="contact-field">
                <label htmlFor="headache">
                  What’s the biggest headache you’d like to fix?
                </label>
                <textarea
                  id="headache"
                  name="headache"
                  rows={4}
                  placeholder="For example: I can’t see which days are actually profitable, I have no clear customer list, or my team keeps asking me for the same numbers."
                />
              </div>

              <button type="submit" className="btn btn-primary contact-submit">
                Book my Smart Checkup
              </button>

              <div className="contact-footer">
                <span>Prefer to call? (403) 555-0123</span>
                <span>Response time: usually within 1 business day.</span>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="footer-logo">The LBE</div>
              <div className="footer-text">
                LBE Inc. — Local Business Enablement, Calgary, Alberta
              </div>
            </div>
            <div className="footer-links">
              <a href="#hero">Home</a>
              <a href="#pricing">Pricing</a>
              <a href="#contact">Contact</a>
              <a href="mailto:hello@thelbe.ca">hello@thelbe.ca</a>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-bottom-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms</a>
            </div>
            <div className="footer-bottom-copy">
              © {new Date().getFullYear()} LBE Inc. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
