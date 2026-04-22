import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Target, TrendingUp, CheckCircle, ChevronDown, ChevronUp, Star, Quote } from 'lucide-react';

const Landing = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    if (openFaq === index) {
      setOpenFaq(null);
    } else {
      setOpenFaq(index);
    }
  };

  const faqs = [
    { question: "How long does a resume review take?", answer: "Our standard delivery time is 48 hours. With the Founder Pass, you get priority 24-hour delivery." },
    { question: "Who are the mentors?", answer: "Our mentors are industry professionals, successful alumni, and startup founders who have successfully scaled their own businesses." },
    { question: "Is my payment secure?", answer: "Yes! We use bank-level encryption and do not store your credit card information on our servers." },
    { question: "Can I upgrade to Founder Pass later?", answer: "Absolutely. You can upgrade at any time from your student dashboard." }
  ];

  return (
    <div className="animate-fade-in">
      {/* HERO SECTION */}
      <section className="hero-section text-center flex flex-col items-center justify-center" style={{ minHeight: '80vh', padding: '100px 24px', position: 'relative', overflow: 'hidden' }}>
        <div className="glow-orb" style={{ top: '10%', left: '20%' }}></div>
        <div className="glow-orb" style={{ bottom: '10%', right: '20%', background: 'rgba(51, 119, 255, 0.4)' }}></div>
        
        <div className="container relative z-10">
          <div className="badge badge-processing inline-block mb-6" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
            🚀 The #1 Platform for Student Founders
          </div>
          <h1 className="mb-6" style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', letterSpacing: '-0.02em' }}>
            Launch Your Startup<br />From The Dorm Room
          </h1>
          <p className="mb-8" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '650px', margin: '0 auto 2.5rem' }}>
            CampusSprint provides premium services, templates, and 1-on-1 mentorship to help ambitious college students build, launch, and scale their ideas.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/register" className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
              Start Building Now <ArrowRight size={20} style={{ marginLeft: '8px' }} />
            </Link>
            <Link to="/services" className="btn btn-secondary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
              View Our Services
            </Link>
          </div>
          
          <div className="mt-12" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            <p>Trusted by students from</p>
            <div className="flex justify-center gap-8 mt-4 opacity-50 filter-grayscale flex-wrap">
              <span className="font-bold text-xl tracking-wider">STANFORD</span>
              <span className="font-bold text-xl tracking-wider">MIT</span>
              <span className="font-bold text-xl tracking-wider">BERKELEY</span>
              <span className="font-bold text-xl tracking-wider">HARVARD</span>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES CARDS */}
      <section className="py-section glass mx-4 md:mx-auto mt-12 mb-24" style={{ maxWidth: '1200px' }}>
        <div className="container text-center">
          <h2 className="mb-4">Everything You Need To Launch</h2>
          <p className="mb-12" style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 3rem' }}>
            We've distilled the startup building process into actionable, high-quality services tailored for the student schedule and budget.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="glass p-6 hover-lift" style={{ padding: '2rem', textAlign: 'left' }}>
              <div style={{ background: 'rgba(0, 82, 255, 0.1)', width: '60px', height: '60px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <Zap size={32} color="var(--accent-blue)" />
              </div>
              <h3 className="mb-2">Rapid Pitch Decks</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Get a professionally designed, investor-ready pitch deck template with structural feedback in 48 hours.</p>
            </div>
            <div className="glass p-6 hover-lift" style={{ padding: '2rem', textAlign: 'left' }}>
              <div style={{ background: 'rgba(0, 82, 255, 0.1)', width: '60px', height: '60px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <Target size={32} color="var(--accent-blue)" />
              </div>
              <h3 className="mb-2">Expert Mentorship</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Book 1-on-1 calls with industry veterans who have successfully raised capital and scaled companies.</p>
            </div>
            <div className="glass p-6 hover-lift" style={{ padding: '2rem', textAlign: 'left' }}>
              <div style={{ background: 'rgba(0, 82, 255, 0.1)', width: '60px', height: '60px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                <TrendingUp size={32} color="var(--accent-blue)" />
              </div>
              <h3 className="mb-2">Resume Optimization</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Optimize your resume for ATS systems to land that crucial internship while building your startup.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING PLANS */}
      <section className="py-section">
        <div className="container text-center">
          <h2 className="mb-4">Simple, Transparent Pricing</h2>
          <p className="mb-12" style={{ color: 'var(--text-secondary)' }}>Invest in your future without breaking the bank.</p>
          
          <div className="grid md:grid-cols-2 gap-8" style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div className="glass hover-glow" style={{ padding: '3rem', textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
              <h3 className="mb-2">A La Carte</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Pay only for the specific services you need right now.</p>
              <div style={{ margin: '2rem 0' }}>
                <span style={{ fontSize: '3.5rem', fontWeight: 'bold', color: 'white' }}>$29</span>
                <span style={{ color: 'var(--text-secondary)' }}> /starting price</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem', flexGrow: 1 }}>
                <li className="flex items-center gap-3 mb-4"><CheckCircle size={20} color="var(--accent-blue)" /> <span style={{ color: 'var(--text-secondary)' }}>Access to all services</span></li>
                <li className="flex items-center gap-3 mb-4"><CheckCircle size={20} color="var(--accent-blue)" /> <span style={{ color: 'var(--text-secondary)' }}>Standard 48h delivery</span></li>
                <li className="flex items-center gap-3 mb-4"><CheckCircle size={20} color="var(--accent-blue)" /> <span style={{ color: 'var(--text-secondary)' }}>Email support</span></li>
              </ul>
              <Link to="/services" className="btn btn-secondary w-full" style={{ width: '100%', padding: '14px' }}>Browse Catalogue</Link>
            </div>

            <div className="glass hover-glow" style={{ padding: '3rem', textAlign: 'left', border: '1px solid var(--accent-blue)', position: 'relative', display: 'flex', flexDirection: 'column', background: 'linear-gradient(145deg, rgba(10,10,11,1) 0%, rgba(0,82,255,0.05) 100%)' }}>
              <div style={{ position: 'absolute', top: '-14px', right: '24px', background: 'var(--accent-blue)', color: 'white', padding: '4px 16px', borderRadius: '100px', fontSize: '0.85rem', fontWeight: 'bold', letterSpacing: '1px' }}>POPULAR</div>
              <h3 className="mb-2">Founder Pass</h3>
              <p style={{ color: 'var(--text-secondary)' }}>The all-inclusive package for serious student founders.</p>
              <div style={{ margin: '2rem 0' }}>
                <span style={{ fontSize: '3.5rem', fontWeight: 'bold', color: 'white' }}>$199</span>
                <span style={{ color: 'var(--text-secondary)' }}> /semester</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, marginBottom: '2rem', flexGrow: 1 }}>
                <li className="flex items-center gap-3 mb-4"><CheckCircle size={20} color="var(--accent-blue)" /> <span style={{ color: 'white', fontWeight: '500' }}>Unlimited</span> <span style={{ color: 'var(--text-secondary)' }}>Resume Reviews</span></li>
                <li className="flex items-center gap-3 mb-4"><CheckCircle size={20} color="var(--accent-blue)" /> <span style={{ color: 'white', fontWeight: '500' }}>1 Free</span> <span style={{ color: 'var(--text-secondary)' }}>Pitch Deck Design</span></li>
                <li className="flex items-center gap-3 mb-4"><CheckCircle size={20} color="var(--accent-blue)" /> <span style={{ color: 'white', fontWeight: '500' }}>Monthly</span> <span style={{ color: 'var(--text-secondary)' }}>Mentorship Calls</span></li>
                <li className="flex items-center gap-3 mb-4"><CheckCircle size={20} color="var(--accent-blue)" /> <span style={{ color: 'white', fontWeight: '500' }}>Priority 24h</span> <span style={{ color: 'var(--text-secondary)' }}>delivery</span></li>
              </ul>
              <Link to="/register" className="btn btn-primary w-full" style={{ width: '100%', padding: '14px' }}>Get Founder Pass</Link>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-section">
        <div className="container">
          <h2 className="text-center mb-12">Hear From Successful Founders</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass p-8 relative hover-lift">
              <Quote size={40} color="var(--accent-blue)" style={{ opacity: 0.2, position: 'absolute', top: '24px', right: '24px' }} />
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} size={18} fill="var(--accent-blue)" color="var(--accent-blue)" />)}
              </div>
              <p style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: 1.8 }}>
                "CampusSprint's pitch deck template and mentorship completely transformed our presentation. We successfully raised our pre-seed round just two months before graduation!"
              </p>
              <div className="flex items-center gap-4">
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'linear-gradient(45deg, #0052FF, #3377FF)' }}></div>
                <div>
                  <h4 style={{ margin: 0 }}>Sarah Jenkins</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>CEO of TechFlow, MIT '25</p>
                </div>
              </div>
            </div>
            
            <div className="glass p-8 relative hover-lift">
              <Quote size={40} color="var(--accent-blue)" style={{ opacity: 0.2, position: 'absolute', top: '24px', right: '24px' }} />
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(i => <Star key={i} size={18} fill="var(--accent-blue)" color="var(--accent-blue)" />)}
              </div>
              <p style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: '2rem', lineHeight: 1.8 }}>
                "The resume review service is unmatched. They knew exactly how to highlight my side projects to get me noticed. Landed a SWE internship at a FAANG company."
              </p>
              <div className="flex items-center gap-4">
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'linear-gradient(45deg, #3377FF, #A1A1AA)' }}></div>
                <div>
                  <h4 style={{ margin: 0 }}>Michael Chen</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>Stanford '26</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-section mx-4 md:mx-auto mb-12" style={{ maxWidth: '800px' }}>
        <div className="container">
          <h2 className="text-center mb-12">Frequently Asked Questions</h2>
          <div className="faq-container">
            {faqs.map((faq, index) => (
              <div key={index} className="glass mb-4 hover-glow" style={{ padding: '0', overflow: 'hidden' }}>
                <button 
                  className="faq-button"
                  onClick={() => toggleFaq(index)}
                  style={{ width: '100%', padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'transparent', border: 'none', color: 'white', fontSize: '1.1rem', fontWeight: '500', cursor: 'pointer', textAlign: 'left' }}
                >
                  {faq.question}
                  <div style={{ transition: 'transform 0.3s ease', transform: openFaq === index ? 'rotate(180deg)' : 'rotate(0)' }}>
                    <ChevronDown size={20} color="var(--accent-blue)" />
                  </div>
                </button>
                <div 
                  className="faq-answer"
                  style={{ 
                    maxHeight: openFaq === index ? '200px' : '0', 
                    opacity: openFaq === index ? 1 : 0,
                    padding: openFaq === index ? '0 24px 24px' : '0 24px',
                    transition: 'all 0.3s ease',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6
                  }}
                >
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-section text-center relative" style={{ background: 'linear-gradient(0deg, rgba(0,82,255,0.05) 0%, rgba(10,10,11,1) 100%)', borderTop: '1px solid var(--border-color)' }}>
        <div className="container">
          <h2 className="mb-4">Ready to start building?</h2>
          <p className="mb-8" style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>Join hundreds of ambitious students launching their dreams today.</p>
          <Link to="/register" className="btn btn-primary" style={{ padding: '16px 40px', fontSize: '1.1rem' }}>Create Free Account</Link>
        </div>
      </section>
    </div>
  );
};

export default Landing;
