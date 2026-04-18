import React, { useState, useEffect } from 'react';
import './App.css';

const faqData = [
  {
    question: "Who is eligible to enroll in these programs?",
    answer: "Our courses are open to anyone! Whether you're a recent graduate, a working professional looking to upskill, or completely transitioning into tech, our curriculum caters to varied experience levels. No strict degree requirements apply."
  },
  {
    question: "Are there any prerequisites before joining?",
    answer: "A fundamental understanding of computer operations is helpful. For MERN Stack, minimal exposure to HTML/CSS is beneficial. For Power BI and SQL, basic analytical thinking is sufficient—we cover everything from ground zero."
  },
  {
    question: "Is the certification recognized globally?",
    answer: "Yes! Upon successful completion of all capstone projects, you will receive an industry-verified digital certificate from Edutech Global that can be added to your LinkedIn and resume."
  },
  {
    question: "What is the learning mode? (Online, Offline, Hybrid)",
    answer: "All workshops and masterclasses are currently delivered 100% Online via interactive live sessions. You will also have lifetime access to class recordings, resources, and our community forum."
  },
  {
    question: "What is your refund policy?",
    answer: "We offer a 7-day money-back guarantee for all our full-length cohorts. If you're not satisfied within your first week of joining, you can request a no-questions-asked refund."
  }
];

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`faq-item ${isOpen ? 'active' : ''}`} onClick={() => setIsOpen(!isOpen)}>
      <div className="faq-question">
        <h4>{question}</h4>
        <span className="faq-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
             <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </span>
      </div>
      <div className="faq-answer">
        <p>{answer}</p>
      </div>
    </div>
  );
};

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="landing-page">
      {/* Navigation Bar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo">Edu<span className="highlight">Tech</span></div>
          <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
            <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#workshops" onClick={() => setMobileMenuOpen(false)}>Workshops</a>
            <a href="#learning-benefits" onClick={() => setMobileMenuOpen(false)}>Learning Path</a>
            <a href="#registration" onClick={() => setMobileMenuOpen(false)}>Registration</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
          </div>
          <div className="nav-right">
            <a href="#registration" className="cta-button nav-cta" style={{textDecoration: 'none'}}>Register</a>
            <button className="hamburger-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=2000')` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-headline">Master the Future of Tech</h1>
          <p className="hero-subheadline">
            Elevate your career with industry-leading courses in Data Science, Web Development, and Analytics. Learn from experts and build a futuristic portfolio.
          </p>
          <a href="#learning-benefits" className="cta-button hero-cta" style={{textDecoration: 'none', display: 'inline-block'}}>Explore Curriculums</a>
        </div>

        {/* Highlight Cards */}
        <div className="highlight-cards-container">
          <div className="highlight-card">
            <div className="card-icon powerbi-icon">📊</div>
            <h3>Power BI Mastery</h3>
            <p>Transform raw data into stunning interactive dashboards. Master data modeling and analytics.</p>
          </div>
          <div className="highlight-card">
            <div className="card-icon sql-icon">🗄️</div>
            <h3>SQL Database Pro</h3>
            <p>Learn complex queries, database design, and high-performance data manipulation from scratch.</p>
          </div>
          <div className="highlight-card">
            <div className="card-icon mern-icon">💻</div>
            <h3>MERN Full-Stack</h3>
            <p>Build scalable web applications with MongoDB, Express, React, and Node.js.</p>
          </div>
        </div>
      </section>

      {/* Workshops Section */}
      <section id="workshops" className="workshops-section">
        <div className="section-header">
          <h2 className="section-title">Exclusive <span className="highlight">Workshops</span></h2>
          <p className="section-subtitle">Accelerate your learning with intensive, hands-on sessions led by industry veterans.</p>
        </div>

        <div className="workshops-container">
          {/* Upcoming Workshop (Brochure Style Focus) */}
          <div className="workshop-brochure upcoming">
            <div className="brochure-glass">
              <div className="workshop-badge">LIVE THIS WEEKEND</div>
              <h3 className="workshop-title">Full-Stack Masterclass: Zero to Deployment</h3>
              
              <div className="workshop-details">
                <div className="detail-item">
                  <span className="icon">📅</span>
                  <div>
                    <strong>Oct 24 - Oct 25, 2026</strong>
                    <span>Saturday & Sunday</span>
                  </div>
                </div>
                <div className="detail-item">
                  <span className="icon">⏰</span>
                  <div>
                    <strong>10:00 AM - 02:00 PM (EST)</strong>
                    <span>4 Hours / Day</span>
                  </div>
                </div>
                <div className="detail-item">
                  <span className="icon">👨‍🏫</span>
                  <div>
                    <strong>Alex Johnson</strong>
                    <span>Sr. Software Engineer @ TechCorp</span>
                  </div>
                </div>
              </div>

              <div className="workshop-actions">
                 <a href="#registration" className="cta-button primary-btn" style={{textDecoration: 'none'}}>Reserve Your Seat</a>
                 <span className="spots-left">🔥 Only 12 spots left!</span>
              </div>
            </div>
          </div>

          {/* Previous Highlights */}
          <div className="workshop-highlights">
             <div className="highlights-header">
               <h3>Previous Highlights</h3>
             </div>
             <div className="highlights-grid">
                <div className="highlight-item">
                  <div className="highlight-img-placeholder sql-bg"></div>
                  <div className="highlight-info">
                    <h4>SQL Performance Tuning</h4>
                    <p>4.9/5 Average Rating • 200+ Attendees</p>
                    <p style={{marginTop: '10px', fontSize: '0.85rem', color: 'var(--primary-color)', fontWeight: '600'}}>Watch Recording ↗</p>
                  </div>
                </div>
                <div className="highlight-item">
                  <div className="highlight-img-placeholder bi-bg"></div>
                  <div className="highlight-info">
                    <h4>Power BI Dashboard Design</h4>
                    <p>Award-winning visualization techniques.</p>
                    <p style={{marginTop: '10px', fontSize: '0.85rem', color: 'var(--primary-color)', fontWeight: '600'}}>Watch Recording ↗</p>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Learning & Benefits Section */}
      <section id="learning-benefits" className="learning-section">
        <div className="section-header">
          <h2 className="section-title">Your <span className="highlight">Learning Path</span></h2>
          <p className="section-subtitle">A structured, immersive journey from basics to industry-ready expert.</p>
        </div>

        <div className="learning-path-container">
          {/* Path Connecting Line */}
          <div className="path-connection-line"></div>

          {/* Path Items */}
          <div className="path-item">
            <div className="path-number">01</div>
            <div className="path-content">
              <div className="path-badge">Visual Analytics</div>
              <h3 className="path-title">Power BI Analytics</h3>
              <p className="path-desc">Transform raw data into strategic insights. From basic DAX to complex interactive dashboards that drive business decisions.</p>
              <ul className="path-features">
                <li><span>✦</span> Data Modeling & DAX</li>
                <li><span>✦</span> Interactive Dashboards</li>
                <li><span>✦</span> Business Intelligence Strategy</li>
              </ul>
            </div>
            <div className="path-visual bi-path-visual">
              <div className="floating-chart">📊</div>
            </div>
          </div>

          <div className="path-item reverse">
            <div className="path-number">02</div>
            <div className="path-content">
              <div className="path-badge">Data Engineering</div>
              <h3 className="path-title">SQL Database Mastery</h3>
              <p className="path-desc">Command your data. Write high-performance queries and design scalable, bulletproof database architectures from scratch.</p>
              <ul className="path-features">
                <li><span>✦</span> Relational DB Design</li>
                <li><span>✦</span> Complex Joins & Subqueries</li>
                <li><span>✦</span> Performance Tuning</li>
              </ul>
            </div>
            <div className="path-visual sql-path-visual">
              <div className="floating-code">{"{…}"}</div>
            </div>
          </div>

          <div className="path-item">
            <div className="path-number">03</div>
            <div className="path-content">
              <div className="path-badge">Engineering</div>
              <h3 className="path-title">MERN Full-Stack Dev</h3>
              <p className="path-desc">Build the future of the web. Architect and deploy full-stack, hyper-scalable web applications with modern tech.</p>
              <ul className="path-features">
                <li><span>✦</span> React UI & State</li>
                <li><span>✦</span> Node & Express APIs</li>
                <li><span>✦</span> MongoDB Architecture</li>
              </ul>
            </div>
            <div className="path-visual mern-path-visual">
              <div className="floating-globe">🌐</div>
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="benefits-wrapper">
          <div className="benefits-glass">
            <div className="benefits-header">
              <h3 className="benefits-title">The Edutech <span className="highlight">Advantage</span></h3>
              <p>We don't just teach code, we build careers.</p>
            </div>
            <div className="benefits-grid">
              <div className="benefit-card">
                <div className="icon-wrapper project-icon">🚀</div>
                <h4>Real-world Projects</h4>
                <p>Build an impressive portfolio with hands-on, industry-relevant challenges rather than textbook theory.</p>
              </div>
              <div className="benefit-card">
                <div className="icon-wrapper cert-icon">🎓</div>
                <h4>Recognized Certification</h4>
                <p>Earn a globally recognized certificate upon successful completion to instantly boost your resume.</p>
              </div>
              <div className="benefit-card">
                <div className="icon-wrapper career-icon">💼</div>
                <h4>Career Support</h4>
                <p>Resume building, mock interviews, and exclusive direct referrals to top-tier tech companies.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Registration & Payment Section */}
      <section id="registration" className="registration-section">
        <div className="section-header">
          <h2 className="section-title">Investment & <span className="highlight">Registration</span></h2>
          <p className="section-subtitle">Transparent pricing. Simple registration. Secure your future today.</p>
        </div>

        <div className="pricing-container">
          {/* Power BI Plan */}
          <div className="pricing-card">
            <div className="course-type bi-type">Power BI</div>
            <h3 className="plan-name">Analytics Pro</h3>
            <div className="price"><span>$</span>199</div>
            <p className="plan-desc">Perfect for aspiring data analysts aiming to master dashboards and analytics.</p>
            <ul className="plan-features">
              <li>Comprehensive DAX training</li>
              <li>Real-time Data Modeling</li>
              <li>1 Capstone Project</li>
              <li>Certificate of Completion</li>
            </ul>
            <a href="#payment-instructions" className="cta-button plan-cta">Select Power BI</a>
          </div>

          {/* MERN Plan */}
          <div className="pricing-card popular">
            <div className="popular-badge">Most Requested</div>
            <div className="course-type mern-type">MERN Stack</div>
            <h3 className="plan-name">Full-Stack Engineer</h3>
            <div className="price"><span>$</span>299</div>
            <p className="plan-desc">The complete package to build highly scalable enterprise web applications.</p>
            <ul className="plan-features">
              <li>Advanced React & Context API</li>
              <li>Node.js / Express Architecture</li>
              <li>MongoDB Optimization</li>
              <li>3 Full-Stack Projects</li>
            </ul>
            <a href="#payment-instructions" className="cta-button plan-cta highlight-cta">Select MERN</a>
          </div>

          {/* SQL Plan */}
          <div className="pricing-card">
            <div className="course-type sql-type">SQL</div>
            <h3 className="plan-name">Database Master</h3>
            <div className="price"><span>$</span>149</div>
            <p className="plan-desc">For developers looking to architect robust databases and tune performance.</p>
            <ul className="plan-features">
              <li>Relational & NoSQL Paradigms</li>
              <li>Query Performance Tuning</li>
              <li>Advanced Database Design</li>
              <li>Certificate of Completion</li>
            </ul>
            <a href="#payment-instructions" className="cta-button plan-cta">Select SQL</a>
          </div>
        </div>

        {/* Steps & Instructions */}
        <div id="payment-instructions" className="registration-instructions-wrapper">
          <div className="steps-container">
            <h3>How to Register</h3>
            <ul className="steps-list">
              <li>
                <div className="step-num">1</div>
                <div className="step-content">
                  <h4>Choose Your Path</h4>
                  <p>Select your desired course from the pricing plans above. Take note of the program cost.</p>
                </div>
              </li>
              <li>
                <div className="step-num">2</div>
                <div className="step-content">
                  <h4>Complete Payment</h4>
                  <p>Transfer the course fee securely using any of our accepted payment methods shown here.</p>
                </div>
              </li>
              <li>
                <div className="step-num">3</div>
                <div className="step-content">
                  <h4>Submit Form</h4>
                  <p>Fill out the official registration Google Form and attach your payment receipt screenshot.</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="payment-info-box">
             <h3>Payment Instructions</h3>
             <div className="payment-methods">
               <div className="method bank">
                 <h5>🏦 Direct Bank Transfer</h5>
                 <p>Bank: Edutech Global Financial<br/>Acct #: 1234-5678-0910<br/>Routing (ACH): 987654321</p>
               </div>
               <div className="method crypto">
                 <h5>💳 Digital Wallet & Cards</h5>
                 <p>PayPal: payments@edutech.global<br/>(Stripe credit card link available inside the form)</p>
               </div>
             </div>
             
             <div className="final-action">
                <a href="https://forms.google.com/" target="_blank" rel="noopener noreferrer" className="cta-button massive-btn">
                  Open Registration Form ↗
                </a>
                <p className="secure-note">🔒 SSL Secured Application Process</p>
             </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="faq-section">
        <div className="section-header">
          <h2 className="section-title">Frequently Asked <span className="highlight">Questions</span></h2>
          <p className="section-subtitle">Everything you need to know before taking the leap.</p>
        </div>

        <div className="faq-container">
          <div className="faq-list">
            {faqData.map((faq, index) => (
              <FAQItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>
          
          <div className="faq-contact">
             <div className="help-icon">💡</div>
             <h3>Still have questions?</h3>
             <p>Our support team is available 24/7 to help you make the right choice.</p>
             <button className="cta-button outline-btn">Contact Support</button>
          </div>
        </div>
      </section>

      {/* Dynamic Footer */}
      <footer className="footer-section">
        <div className="footer-top-border"></div>
        <div className="footer-container">
          <div className="footer-brand">
            <div className="logo footer-logo">Edu<span className="highlight">Tech</span></div>
            <p className="footer-desc">Empowering the next generation of data and engineering leaders with industry-driven learning programs.</p>
            <div className="social-links">
              <a href="#linkedin" className="social-icon">in</a>
              <a href="#twitter" className="social-icon">tw</a>
              <a href="#youtube" className="social-icon">yt</a>
              <a href="#github" className="social-icon">gh</a>
            </div>
          </div>

          <div className="footer-links-group">
            <h4>Programs</h4>
            <a href="#payment-instructions">Power BI Analytics</a>
            <a href="#payment-instructions">SQL Database Pro</a>
            <a href="#payment-instructions">MERN Full-Stack</a>
          </div>

          <div className="footer-links-group">
            <h4>Company</h4>
            <a href="#home">About Us</a>
            <a href="#workshops">Workshops</a>
            <a href="#faq">FAQ</a>
            <a href="#registration">Contact</a>
          </div>

          <div className="footer-newsletter">
            <h4>Stay Updated</h4>
            <p>Get the latest workshop announcements and exclusive tech insights.</p>
            <div className="newsletter-box">
              <input type="email" placeholder="Enter your email" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} EduTech Global. All rights reserved.</p>
          <div className="footer-legal">
             <a href="#privacy">Privacy Policy</a>
             <a href="#terms">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
