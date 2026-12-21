
import { useState } from 'react'
import {
  GraduationCap, BookOpen, Atom, Calculator,
  FlaskConical, Globe, ArrowRight, Play,
  Sparkles, Trophy, Menu, X, Search,
  ChevronRight, Clock, Target, Layers,
  Sun, Moon, Palette, CheckCircle2,
  Brain, ChartNoAxesCombined
} from 'lucide-react'

type Theme = 'light' | 'dark' | 'purple' | 'emerald'

const classes = [6, 7, 8, 9, 10]

const subjects = [
  { name: 'Mathematics', bn: 'গণিত', icon: Calculator, color: 'blue' },
  { name: 'Physics', bn: 'পদার্থবিজ্ঞান', icon: Atom, color: 'purple' },
  { name: 'Chemistry', bn: 'রসায়ন', icon: FlaskConical, color: 'orange' },
  { name: 'Biology', bn: 'জীববিজ্ঞান', icon: Brain, color: 'green' },
  { name: 'English', bn: 'ইংরেজি', icon: Globe, color: 'pink' },
  { name: 'General Science', bn: 'সাধারণ বিজ্ঞান', icon: Sparkles, color: 'cyan' }
]

const features = [
  {
    icon: Play,
    title: 'Video Lessons',
    bn: 'অভিজ্ঞ শিক্ষকদের ভিডিও ক্লাস'
  },
  {
    icon: Target,
    title: 'Online Quiz',
    bn: 'নিজেকে যাচাই করো নিয়মিত'
  },
  {
    icon: Layers,
    title: 'Question Bank',
    bn: 'অধ্যায়ভিত্তিক প্রশ্ন অনুশীলন'
  }
]

const themes: { id: Theme; label: string; color: string }[] = [
  { id: 'light', label: 'Light', color: '#3978ed' },
  { id: 'dark', label: 'Dark', color: '#263653' },
  { id: 'purple', label: 'Purple', color: '#9565df' },
  { id: 'emerald', label: 'Emerald', color: '#159d75' }
]

function App() {
  const [theme, setTheme] = useState<Theme>('light')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [selectedClass, setSelectedClass] = useState(10)
  const [search, setSearch] = useState('')

  const filteredSubjects = subjects.filter(subject =>
    `${subject.name} ${subject.bn}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  const closeMenu = () => setMobileMenu(false)

  return (
    <div className={`app theme-${theme}`}>

      {/* Navigation */}
      <header className="navbar">
        <div className="nav-inner">

          <a href="#" className="brand">
            <span className="brand-icon">
              <GraduationCap size={27} />
            </span>
            <span>
              Edu<span className="brand-accent">Nova</span>
              <small>LEARN WITHOUT LIMITS</small>
            </span>
          </a>

          <nav className={`nav-links ${mobileMenu ? 'nav-open' : ''}`}>
            <a href="#" className="nav-active" onClick={closeMenu}>Home</a>
            <a href="#classes" onClick={closeMenu}>Classes</a>
            <a href="#subjects" onClick={closeMenu}>Subjects</a>
            <a href="#features" onClick={closeMenu}>Features</a>
          </nav>

          <div className="nav-actions">
            <div className="theme-picker">
              {themes.map(item => (
                <button
                  key={item.id}
                  className={`theme-dot ${theme === item.id ? 'theme-selected' : ''}`}
                  style={{ '--dot-color': item.color } as React.CSSProperties}
                  onClick={() => setTheme(item.id)}
                  title={`${item.label} Theme`}
                  aria-label={`${item.label} Theme`}
                />
              ))}
            </div>

            <a href="#classes" className="nav-login">
              Sign In
            </a>

            <a href="#classes" className="nav-cta">
              Get Started <ArrowRight size={16} />
            </a>
          </div>

          <button
            className="mobile-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle navigation"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>

        </div>
      </header>

      <main>

        {/* Hero */}
        <section className="hero-section">
          <div className="hero-glow glow-one" />
          <div className="hero-glow glow-two" />

          <div className="hero-container">

            <div className="hero-content">

              <div className="hero-badge">
                <Sparkles size={15} />
                THE FUTURE OF LEARNING
                <span className="badge-dot" />
              </div>

              <h1>
                তোমার শেখার
                <br />
                নতুন <span className="gradient-text">গন্তব্য।</span>
              </h1>

              <p className="hero-description">
                পড়াশোনাকে আরও সহজ, স্মার্ট এবং আনন্দদায়ক
                করতে EduNova রয়েছে তোমার পাশে।
                Class 6 থেকে Class 10 পর্যন্ত সবকিছু এক জায়গায়।
              </p>

              <div className="hero-buttons">
                <a href="#classes" className="primary-button">
                  Start Learning <ArrowRight size={19} />
                </a>

                <a href="#features" className="secondary-button">
                  <span className="play-circle">
                    <Play size={15} fill="currentColor" />
                  </span>
                  Explore Platform
                </a>
              </div>

              <div className="hero-trust">
                <div className="trust-icon">
                  <CheckCircle2 size={19} />
                </div>
                <div>
                  <strong>Learn at your own pace</strong>
                  <span>একটি স্মার্ট শেখার অভিজ্ঞতা</span>
                </div>
              </div>

            </div>

            {/* Dashboard Preview */}
            <div className="hero-visual">

              <div className="floating-tag tag-top">
                <span className="floating-icon purple-icon">
                  <Trophy size={18} />
                </span>
                <span>
                  <strong>Keep Learning!</strong>
                  <small>Every day counts</small>
                </span>
              </div>

              <div className="dashboard-preview">

                <div className="preview-header">
                  <div>
                    <span className="preview-label">YOUR LEARNING SPACE</span>
                    <h3>Welcome to EduNova</h3>
                  </div>
                  <div className="preview-avatar">
                    <GraduationCap size={23} />
                  </div>
                </div>

                <div className="preview-feature">
                  <div className="preview-feature-top">
                    <span className="preview-chip">
                      <Sparkles size={12} /> LEARN SMARTER
                    </span>
                    <BookOpen size={23} />
                  </div>

                  <h3>Unlock Your Potential.</h3>
                  <p>Discover. Learn. Achieve.</p>

                  <div className="preview-progress">
                    <span />
                  </div>
                  <small>Explore your learning journey</small>
                </div>

                <div className="preview-stats">
                  <div className="preview-stat">
                    <span className="stat-icon blue-stat">
                      <BookOpen size={19} />
                    </span>
                    <strong>05</strong>
                    <small>Classes</small>
                  </div>

                  <div className="preview-stat">
                    <span className="stat-icon purple-stat">
                      <Target size={19} />
                    </span>
                    <strong>MCQ</strong>
                    <small>Quiz Practice</small>
                  </div>

                  <div className="preview-stat">
                    <span className="stat-icon orange-stat">
                      <ChartNoAxesCombined size={19} />
                    </span>
                    <strong>Track</strong>
                    <small>Your Progress</small>
                  </div>
                </div>

                <div className="preview-footer">
                  <span className="online-indicator" />
                  Your journey starts here
                  <Sparkles size={15} />
                </div>

              </div>

              <div className="floating-tag tag-bottom">
                <span className="floating-icon green-icon">
                  <CheckCircle2 size={19} />
                </span>
                <span>
                  <strong>Smart Learning</strong>
                  <small>Made for students</small>
                </span>
              </div>

            </div>
          </div>

          {/* Hero Bottom Stats */}
          <div className="hero-bottom">
            <div className="hero-bottom-item">
              <BookOpen size={21} />
              <span><strong>05</strong> Classes</span>
            </div>
            <div className="hero-bottom-item">
              <GraduationCap size={21} />
              <span><strong>06+</strong> Subjects</span>
            </div>
            <div className="hero-bottom-item">
              <Target size={21} />
              <span><strong>MCQ</strong> Practice</span>
            </div>
            <div className="hero-bottom-item">
              <Trophy size={21} />
              <span><strong>Smart</strong> Learning</span>
            </div>
          </div>

        </section>

        {/* Classes */}
        <section className="section classes-section" id="classes">
          <div className="section-container">

            <div className="section-heading">
              <div>
                <span className="section-eyebrow">FIND YOUR CLASS</span>
                <h2>Choose Your <span>Class.</span></h2>
                <p>তোমার শ্রেণি নির্বাচন করে শেখা শুরু করো।</p>
              </div>
              <span className="section-count">01 / CLASSES</span>
            </div>

            <div className="class-grid">
              {classes.map(item => (
                <button
                  key={item}
                  className={`class-card ${selectedClass === item ? 'class-active' : ''}`}
                  onClick={() => setSelectedClass(item)}
                >
                  <span className="class-number">
                    {String(item).padStart(2, '0')}
                  </span>
                  <span className="class-info">
                    <strong>Class {item}</strong>
                    <small>Explore subjects</small>
                  </span>
                  <ChevronRight size={19} className="class-arrow" />
                </button>
              ))}
            </div>

            <div className="class-selection">
              <CheckCircle2 size={17} />
              Selected: <strong>Class {selectedClass}</strong>
              <span>Subject Explorer নিচে দেখো</span>
            </div>

          </div>
        </section>

        {/* Subjects */}
        <section className="section subjects-section" id="subjects">
          <div className="section-container">

            <div className="section-heading">
              <div>
                <span className="section-eyebrow">EXPLORE KNOWLEDGE</span>
                <h2>Explore Your <span>Subjects.</span></h2>
                <p>প্রতিটি বিষয়ে নিজের দক্ষতা গড়ে তোলো।</p>
              </div>

              <div className="subject-search">
                <Search size={18} />
                <input
                  type="search"
                  placeholder="Search subjects..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="subject-grid">
              {filteredSubjects.map(subject => {
                const Icon = subject.icon

                return (
                  <button className="subject-card" key={subject.name}>
                    <span className={`subject-icon ${subject.color}`}>
                      <Icon size={25} />
                    </span>
                    <span className="subject-details">
                      <strong>{subject.name}</strong>
                      <small>{subject.bn}</small>
                    </span>
                    <ArrowRight size={18} className="subject-arrow" />
                  </button>
                )
              })}
            </div>

            {filteredSubjects.length === 0 && (
              <p className="empty-search">কোনো Subject পাওয়া যায়নি।</p>
            )}

          </div>
        </section>

        {/* Features */}
        <section className="section features-section" id="features">
          <div className="section-container">

            <div className="features-heading">
              <span className="section-eyebrow">WHY EDUNOVA</span>
              <h2>Everything You Need to <span>Grow.</span></h2>
              <p>
                পড়াশোনার প্রয়োজনীয় সবকিছু একটি প্ল্যাটফর্মে।
              </p>
            </div>

            <div className="feature-grid">
              {features.map((feature, index) => {
                const Icon = feature.icon

                return (
                  <div className="feature-card" key={feature.title}>
                    <span className="feature-number">
                      0{index + 1}
                    </span>
                    <span className="feature-icon">
                      <Icon size={27} />
                    </span>
                    <h3>{feature.title}</h3>
                    <p>{feature.bn}</p>
                    <ArrowRight size={19} className="feature-arrow" />
                  </div>
                )
              })}
            </div>

          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="cta-inner">
            <div className="cta-decoration">
              <Sparkles size={35} />
            </div>
            <span className="section-eyebrow">YOUR FUTURE STARTS HERE</span>
            <h2>Ready to Start Your <span>Journey?</span></h2>
            <p>আজ থেকেই নিজের শেখার যাত্রা শুরু করো।</p>
            <a href="#classes" className="primary-button cta-button">
              Explore Classes <ArrowRight size={19} />
            </a>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">

          <div className="footer-brand">
            <a href="#" className="brand">
              <span className="brand-icon">
                <GraduationCap size={26} />
              </span>
              <span>
                Edu<span className="brand-accent">Nova</span>
                <small>LEARN WITHOUT LIMITS</small>
              </span>
            </a>
            <p>Learn Today. Lead Tomorrow.</p>
          </div>

          <div className="footer-links">
            <a href="#classes">Classes</a>
            <a href="#subjects">Subjects</a>
            <a href="#features">Features</a>
          </div>

          <div className="footer-copy">
            © 2026 EduNova. All rights reserved.
          </div>

        </div>
      </footer>

    </div>
  )
}

export default App
