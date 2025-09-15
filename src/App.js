import React, { useState, useEffect, useRef, useCallback } from 'react';
import { FaMoon, FaSun, FaBars, FaTimes, FaInstagram, FaYoutube } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import './styles.css';

// AI Tool Logos - Replace with actual image URLs
const aiTools = {
  sora: 'https://via.placeholder.com/100x50?text=Sora',
  runway: 'https://via.placeholder.com/100x50?text=Runway',
  veo: 'https://via.placeholder.com/100x50?text=Veo',
  kling: 'https://via.placeholder.com/100x50?text=Kling',
  elevenlabs: 'https://via.placeholder.com/100x50?text=ElevenLabs',
  luma: 'https://via.placeholder.com/100x50?text=Luma',
  midjourney: 'https://via.placeholder.com/100x50?text=Midjourney',
  topaz: 'https://via.placeholder.com/100x50?text=Topaz',
};

const App = () => {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return true;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`app-container ${darkMode ? 'dark-mode' : 'light-mode'}`}>
      <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
      <main>
        <HeroSection />
        <ServicesSection />
        <WorkflowSection />
        <AchievementsSection />
        <PortfolioSection />
        <TestimonialsSection />
        <PricingSection />
        <AboutSection />
        <CTASection />
      </main>
      <SocialSidebar />
      <FloatingCTA />
      <Footer />
    </div>
  );
};

const Navbar = ({ toggleDarkMode, darkMode }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <a href="#hero" className="brand-name">nakroos</a>

        <div className="desktop-nav">
          <NavLink href="#services">Services</NavLink>
          <NavLink href="#workflow">Workflow</NavLink>
          <NavLink href="#portfolio">Portfolio</NavLink>
          <NavLink href="#testimonials">Testimonials</NavLink>
          <NavLink href="#pricing">Pricing</NavLink>
          <NavLink href="#about">About</NavLink>
          <NavLink href="#contact">Contact</NavLink>
          <button
            onClick={toggleDarkMode}
            className="dark-mode-toggle"
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        <div className="mobile-nav">
          <button onClick={toggleDarkMode} className="mobile-dark-toggle" aria-label="Toggle Dark Mode">
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="mobile-menu-button">
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="mobile-menu">
          <NavLink href="#services" onClick={() => setIsOpen(false)}>Services</NavLink>
          <NavLink href="#workflow" onClick={() => setIsOpen(false)}>Workflow</NavLink>
          <NavLink href="#portfolio" onClick={() => setIsOpen(false)}>Portfolio</NavLink>
          <NavLink href="#testimonials" onClick={() => setIsOpen(false)}>Testimonials</NavLink>
          <NavLink href="#pricing" onClick={() => setIsOpen(false)}>Pricing</NavLink>
          <NavLink href="#about" onClick={() => setIsOpen(false)}>About</NavLink>
          <NavLink href="#contact" onClick={() => setIsOpen(false)}>Contact</NavLink>
        </div>
      )}
    </nav>
  );
};

const NavLink = ({ href, children, onClick }) => (
  <a
    href={href}
    onClick={onClick}
    className="nav-link"
  >
    {children}
    <span className="nav-link-underline"></span>
  </a>
);

const AnimatedSection = ({ children, className = '', id }) => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const handleIntersect = useCallback((entries) => {
    const [entry] = entries;
    if (entry.isIntersecting) {
      setIsVisible(true);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(handleIntersect, {
      root: null,
      rootMargin: '0px',
      threshold: 0.1,
    });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [handleIntersect]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`section ${isVisible ? 'visible' : 'hidden'} ${className}`}
    >
      {children}
    </section>
  );
};

const HeroSection = () => {
  return (
    <AnimatedSection id="hero" className="hero-section">
      <div className="hero-overlay"></div>
      <div className="hero-pattern"></div>

      <div className="hero-content">
        <h1 className="hero-title">
          Transform Your Vision into Viral Success with <span className="hero-highlight">nakroos</span>
        </h1>
        <p className="hero-subtitle">
          Are your videos struggling to get clicks? Is your content feeling stale? I'm here to inject life into your digital presence with eye-catching YouTube thumbnails and cutting-edge AI content creation.
        </p>
        <div className="hero-buttons">
          <a href="#services" className="primary-button">
            See How I Can Help
          </a>
          <a href="#contact" className="secondary-button">
            Let's Chat About Your Project
          </a>
        </div>
        <div className="hero-stats">
          <p className="stats-badge">
            <span className="stat-number">40K+</span> followers • <span className="stat-number">50M+</span> views across reels
          </p>
        </div>
      </div>
    </AnimatedSection>
  );
};

const ServicesSection = () => {
  const services = [
    {
      title: "Photoshop Mastery: Thumbnails That Grab Attention!",
      description: "Are your amazing YouTube videos getting lost in the crowd? It's frustrating when your hard work doesn't get seen! With over 2 years of experience and more than 80 thumbnail projects completed across 30+ unique styles (including real-life, finance, vlogs, food, and more), I create eye-catching, click-worthy, and branded visuals that make people stop scrolling and click YOUR video. Stop missing out on views let's design thumbnails that turn browsers into viewers!",
      icon: <div className="service-icon blue-icon">🎨</div>,
    },
    {
      title: "AI Content Creation: Your Ideas, Supercharged!",
      description: "Imagine producing endless, high-impact content without the usual stress or high costs. Traditional content creation is slow and expensive, but not anymore. With cutting-edge AI tools like Runway ML, Sora by OpenAI, Pika, ElevenLabs, and D-ID, I turn your simple ideas into stunning 4K videos, emotionally-rich voiceovers, and cinematic short films. This isn't just content it's a future-proof strategy built for virality and attention. Say goodbye to creative burnout and hello to a flood of new viewers ready to engage with your brand!",
      icon: <div className="service-icon green-icon">🤖</div>,
    },
  ];

  return (
    <AnimatedSection id="services" className="services-section">
      <h2 className="section-title">My Services: Solving Your Digital Challenges</h2>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-icon-container">
              {service.icon}
            </div>
            <h3 className="service-title">{service.title}</h3>
            <p className="service-description">{service.description}</p>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
};

const WorkflowSection = () => {
  return (
    <AnimatedSection id="workflow" className="workflow-section">
      <h2 className="section-title">My Proven Workflows</h2>
      
      <div className="workflow-container">
        <div className="workflow-card">
          <h3 className="workflow-title">🎨 YouTube Thumbnail Design</h3>
          <p className="workflow-description">
            I use the same workflow that Mr. Beast's thumbnail designer (Chucky) uses:
          </p>
          <ol className="workflow-steps">
            <li>Draw a thumbnail idea concept art (illustration)</li>
            <li>Shoot sources (Google)</li>
            <li>Make a final thumbnail (A/B test)</li>
          </ol>
          <div className="workflow-quote">
            <h4>MrBeast on Thumbnails:</h4>
            <p>
              "MrBeast said making great thumbnails is like cooking hard to describe, but you know when it works. He shared how small mistakes can ruin a thumbnail: his friend made one where cops wore yellow vests (so they didn't look like cops), the flag blended with the pole, his shirt had too many colors, and the cars weren't police cars. <strong>These small issues made the thumbnail confusing and boring.</strong> MrBeast said fixing just 4 5 things could've made a big difference in views."
            </p>
            <p>
              "He explained that he makes hundreds or even thousands of thumbnail versions because getting it right is that important. In one video about a giant burger, even though the idea was strong, one version failed because his body looked fake (Photoshopped legs bent wrong) and he was too small next to the burger."
            </p>
            <p>
              "He teaches that thumbnails must tell a clear, exciting story at first glance. It's okay to exaggerate size, scale, or even logic as long as it grabs attention. And always keep brand recognition: his face is big on the left in every thumbnail so viewers instantly know it's his content. <strong>The big lesson? Details matter. Thumbnails make or break your video. Don't settle. Iterate.</strong>"
            </p>
          </div>
        </div>

        <div className="workflow-card">
          <h3 className="workflow-title">🎬 Ultra-Pro AI Content Workflow</h3>
          <div className="workflow-grid">
            <div className="workflow-step">
              <h4>1. Pre-production & Ideation</h4>
              <ul>
                <li><strong>Sora (OpenAI)</strong>  Storyboarding and narrative planning</li>
                <li><strong>Runway Gen-3 Alpha</strong>  Mood boards and reference frames</li>
                <li><strong>Midjourney / Stable Diffusion</strong>  Key-frame art and character design</li>
              </ul>
            </div>
            <div className="workflow-step">
              <h4>2. Video Generation</h4>
              <ul>
                <li><strong>Google Veo 3</strong> Cinematic visuals with native synced audio</li>
                <li><strong>Kling</strong> Hyper-realistic motion and lip-sync</li>
                <li><strong>Luma Labs Dream Machine</strong> Fast, iteratable creation</li>
              </ul>
            </div>
            <div className="workflow-step">
              <h4>3. Audio & Voiceover</h4>
              <ul>
                <li><strong>ElevenLabs</strong> Studio-quality voice synthesis</li>
                <li><strong>Veo 3 built-in audio</strong> SFX, ambience, music</li>
              </ul>
            </div>
            <div className="workflow-step">
              <h4>4. Post-Production</h4>
              <ul>
                <li><strong>Topaz Video AI</strong> Upscale to 4K</li>
                <li><strong>Adobe Premiere / DaVinci Resolve</strong> Final editing</li>
              </ul>
            </div>
          </div>
          
          <div className="ai-tools-section">
            <h4>AI Tools I Use:</h4>
            <div className="ai-tools-grid">
              <a href="https://openai.com/sora" target="_blank" rel="noopener noreferrer">
                <img src={aiTools.sora} alt="Sora AI" className="ai-tool-logo" />
              </a>
              <a href="https://runwayml.com" target="_blank" rel="noopener noreferrer">
                <img src={aiTools.runway} alt="Runway ML" className="ai-tool-logo" />
              </a>
              <a href="https://veo.google" target="_blank" rel="noopener noreferrer">
                <img src={aiTools.veo} alt="Google Veo" className="ai-tool-logo" />
              </a>
              <a href="https://klingai.com" target="_blank" rel="noopener noreferrer">
                <img src={aiTools.kling} alt="Kling AI" className="ai-tool-logo" />
              </a>
              <a href="https://elevenlabs.io" target="_blank" rel="noopener noreferrer">
                <img src={aiTools.elevenlabs} alt="ElevenLabs" className="ai-tool-logo" />
              </a>
              <a href="https://lumalabs.ai" target="_blank" rel="noopener noreferrer">
                <img src={aiTools.luma} alt="Luma AI" className="ai-tool-logo" />
              </a>
              <a href="https://midjourney.com" target="_blank" rel="noopener noreferrer">
                <img src={aiTools.midjourney} alt="Midjourney" className="ai-tool-logo" />
              </a>
              <a href="https://topazlabs.com" target="_blank" rel="noopener noreferrer">
                <img src={aiTools.topaz} alt="Topaz Video AI" className="ai-tool-logo" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

const AchievementsSection = () => {
  const achievements = [
    { value: "13K+", label: "Instagram Followers", color: "blue" },
    { value: "30M+", label: "Views Across Reels", color: "green" },
    { value: "3,000+", label: "YouTube Subscribers", color: "teal" },
    { value: "2.2M+", label: "YouTube Views", color: "cyan" },
    { value: "80+", label: "Photoshop Thumbnail Designs", color: "indigo" },
    { value: "95%", label: "Client Satisfaction Rate", color: "pink" },
  ];

  return (
    <AnimatedSection id="achievements" className="achievements-section">
      <h2 className="section-title">My Impact: Numbers That Speak Volumes</h2>
      <div className="achievements-grid">
        {achievements.map((item, index) => (
          <div key={index} className={`achievement-card ${item.color}-card`}>
            <p className="achievement-value">{item.value}</p>
            <p className="achievement-label">{item.label}</p>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
};

const PortfolioSection = () => {
  const portfolioItems = [
    { id: 1, title: "Viral Gaming Thumbnail Design", category: "Photoshop", imageUrl: "https://placehold.co/400x300/2563EB/ffffff?text=Gaming+Thumb" },
    { id: 2, title: "Captivating Finance Thumbnail", category: "Photoshop", imageUrl: "https://placehold.co/400x300/1D4ED8/ffffff?text=Finance+Thumb" },
    { id: 3, title: "Dynamic AI Explainer Video", category: "AI Video", imageUrl: "https://placehold.co/400x300/059669/ffffff?text=AI+Explainer" },
    { id: 4, title: "Engaging Vlog Style Thumbnail", category: "Photoshop", imageUrl: "https://placehold.co/400x300/3B82F6/ffffff?text=Vlog+Thumb" },
    { id: 5, title: "AI-Generated Cinematic Short Film", category: "AI Video", imageUrl: "https://placehold.co/400x300/047857/ffffff?text=AI+Film" },
    { id: 6, title: "IRL Content Thumbnail Mastery", category: "Photoshop", imageUrl: "https://placehold.co/400x300/60A5FA/ffffff?text=IRL+Thumb" },
  ];

  return (
    <AnimatedSection id="portfolio" className="portfolio-section">
      <h2 className="section-title">My Creative Showcase: See the Results!</h2>
      <p className="section-subtitle">
        Ready to be impressed? Here's a glimpse into my best work, showing how my unique blend of AI innovation and design precision delivers real impact.
      </p>
      <div className="portfolio-grid">
        {portfolioItems.map((item) => (
          <div key={item.id} className="portfolio-card">
            <img
              src={item.imageUrl}
              alt={item.title}
              className="portfolio-image"
              onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/400x300/4B0082/ffffff?text=Image+Error"; }}
            />
            <div className="portfolio-details">
              <h3 className="portfolio-title">{item.title}</h3>
              <p className={`portfolio-category ${item.category.replace(/\s+/g, '-').toLowerCase()}`}>{item.category}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="portfolio-cta">
        <a href="#" className="primary-button">View All My Masterpieces</a>
      </div>
    </AnimatedSection>
  );
};

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "nakroos didn't just design thumbnails; he crafted visual magnets that instantly boosted my YouTube channel's click-through rate. His understanding of what makes content 'pop' is unparalleled!",
      author: "Alex R.",
      role: "Thriving YouTuber",
    },
    {
      quote: "The AI-generated video and audio content from nakroos was revolutionary. It felt like he read my mind and produced exactly what I envisioned, but faster and with incredible quality. A true game-changer for my brand.",
      author: "Sarah L.",
      role: "Innovative Startup Founder",
    },
    {
      quote: "Working with nakroos was an absolute pleasure. His ability to translate complex ideas into engaging AI content is simply amazing. He delivers premium quality every single time.",
      author: "Jessica M.",
      role: "Digital Marketing Strategist",
    },
  ];

  return (
    <AnimatedSection id="testimonials" className="testimonials-section">
      <h2 className="section-title">Voices of Success: What Happy Clients Say</h2>
      <p className="section-subtitle">
        Don't just take my word for it. Hear directly from real clients who have seen amazing results by working with nakroos.
      </p>
      <div className="testimonials-grid">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="testimonial-card">
            <p className="testimonial-quote">"{testimonial.quote}"</p>
            <div className="testimonial-author">
              <p className="author-name">{testimonial.author}</p>
              <p className="author-role">{testimonial.role}</p>
            </div>
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
};

const PricingSection = () => {
  return (
    <AnimatedSection id="pricing" className="pricing-section">
      <h2 className="section-title">Pricing Premium AI Content Services</h2>
      
      <div className="pricing-intro">
        <p>
          You're not just buying a service — you're investing in <strong>elite-level AI storytelling</strong> that grabs attention, sparks emotion, and converts viewers.
          Each project is crafted using the <strong>world's most advanced AI tools</strong> backed by creative direction, voice, sound, and motion control all tuned for <strong>maximum impact</strong>.
        </p>
        <p className="pricing-tagline">
          This isn't basic. This isn't cheap. This is cinematic-level content made for creators who want to dominate.
        </p>
      </div>

      <div className="pricing-grid">
        <div className="pricing-card">
          <h3 className="pricing-title">🎨 Custom Thumbnail Design</h3>
          <p className="pricing-price">$99 <span className="pricing-per">per thumbnail</span></p>
          <ul className="pricing-features">
            <li>Professional Photoshop design</li>
            <li>3 concept variations</li>
            <li>2 rounds of revisions</li>
            <li>Optimized for YouTube/Instagram</li>
            <li>Fast 48-hour delivery</li>
          </ul>
          <a href="#contact" className="primary-button">Get Started</a>
        </div>

        <div className="pricing-card featured">
          <div className="featured-badge">Most Popular</div>
          <h3 className="pricing-title">🎬 Premium AI Video</h3>
          <p className="pricing-price">$499 <span className="pricing-per">per video</span></p>
          <ul className="pricing-features">
            <li>15-60 second custom AI video</li>
            <li>Story + visuals + voiceover</li>
            <li>Studio-quality SFX and music</li>
            <li>Full HD or 4K delivery</li>
            <li>2 concept revisions</li>
          </ul>
          <a href="#contact" className="primary-button">Get Started</a>
        </div>

        <div className="pricing-card">
          <h3 className="pricing-title">🚀 Video + Thumbnail Bundle</h3>
          <p className="pricing-price">$549 <span className="pricing-per">per project</span></p>
          <ul className="pricing-features">
            <li>1 Premium AI Video (15-60 sec)</li>
            <li>2 Custom Thumbnail Designs</li>
            <li>Coordinated visual style</li>
            <li>Priority delivery</li>
            <li>3 concept revisions</li>
          </ul>
          <a href="#contact" className="primary-button">Get Started</a>
        </div>
      </div>

      <div className="addons-section">
        <h3 className="addons-title">Optional Add-Ons</h3>
        <div className="addons-grid">
          <div className="addon-card">
            <p className="addon-name">Extra thumbnail variations</p>
            <p className="addon-price">+$30</p>
          </div>
          <div className="addon-card">
            <p className="addon-name">4K Video Upgrade</p>
            <p className="addon-price">+$40</p>
          </div>
          <div className="addon-card">
            <p className="addon-name">Multilingual voiceover</p>
            <p className="addon-price">+$60</p>
          </div>
          <div className="addon-card">
            <p className="addon-name">Styled subtitles</p>
            <p className="addon-price">+$30</p>
          </div>
        </div>
      </div>

      <div className="pricing-cta">
        <p className="pricing-promise">
          🎯 <strong>I don't create low-effort content.</strong> I design cinematic, AI-powered visuals that speak for your brand, your vibe, and your goals. If you value real growth, real quality, and real results — let's work together.
        </p>
        <a href="#contact" className="secondary-button">Need Something Custom?</a>
      </div>
    </AnimatedSection>
  );
};

const AboutSection = () => {
  return (
    <AnimatedSection id="about" className="about-section">
      <h2 className="section-title">About nakroos: Where Creativity Meets Cutting-Edge AI</h2>
      <div className="about-content">
        <p>
          Hello! I'm <span className="highlight-text">nakroos</span>, a passionate creator and digital artist. My journey started with mastering Photoshop and visual design, giving me a strong foundation in creating eye-catching thumbnails and graphics. But my true excitement lies in pushing boundaries with the incredible power of Artificial Intelligence.
        </p>
        <p>
          This unique mix of design skills and AI innovation lets me offer services that truly stand out. I've not only grown my online presence to over <span className="highlight-text">2.2 million views</span> and built a community of <span className="highlight-text">3,000+ YouTube subscribers</span> by creating engaging content, but I've also become an expert in visual storytelling with over <span className="highlight-text">80 Photoshop thumbnail designs</span>. I know exactly what makes people click!
        </p>
        <p>
          My promise to you is simple: I deliver <span className="highlight-text">premium, high-value work</span> that directly solves your problems and makes your brand shine. Whether it's crafting thumbnails that boost your CTR or creating AI-powered videos that captivate your audience, I'm here to turn your biggest digital dreams into reality with unmatched quality and speed. Let's create something truly extraordinary together!
        </p>
      </div>
    </AnimatedSection>
  );
};

const CTASection = () => {
  return (
    <AnimatedSection id="contact" className="cta-section">
      <h2 className="cta-title">Ready to Make Your Digital Mark?</h2>
      <p className="cta-subtitle">
        Don't let your amazing content go unnoticed. If you're looking for captivating visuals or viral content strategies, you've found the right partner. Let's talk about how my services can solve your unique challenges.
      </p>
      <div className="cta-buttons">
        <a href="mailto:nakroosai@gmail.com" className="primary-button">
          Hire Me Today
        </a>
        <a href="#" target="_blank" rel="noopener noreferrer" className="secondary-button">
          WhatsApp Me
        </a>
        <a href="#portfolio" className="tertiary-button">
          Explore My Work
        </a>
      </div>
    </AnimatedSection>
  );
};

const FloatingCTA = () => {
  return (
    <a href="#contact" className="floating-cta" aria-label="Contact Me Directly">
      Let's Talk!
    </a>
  );
};

const SocialSidebar = () => {
  return (
    <div className="social-sidebar">
      <a href="https://www.instagram.com/nakroos/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
        <FaInstagram />
      </a>
      <a href="https://youtube.com/nakrooos/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="YouTube">
        <FaYoutube />
      </a>
      <a href="mailto:nakroosai@gmail.com" className="social-icon" aria-label="Email">
        <FiMail />
      </a>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} nakroos. All rights reserved. Crafted with AI and Passion.</p>
      <p>Designed and Developed with ❤️ by nakroos</p>
    </footer>
  );
};

export default App;