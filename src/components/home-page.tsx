import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  Camera,
  Compass,
  Flame,
  Footprints,
  Globe2,
  Heart,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import ayyappaHero from "@/assets/ayyappa-hero.jpg";
import sacredSteps from "@/assets/sabarimala-steps.jpg";

type Language = "ta" | "en";

const navigation = [
  { id: "about", ta: "அறிமுகம்", en: "About" },
  { id: "activities", ta: "சேவைகள்", en: "Activities" },
  { id: "yatra", ta: "யாத்திரை", en: "Yatra" },
  { id: "events", ta: "நிகழ்வுகள்", en: "Events" },
  { id: "gallery", ta: "படத்தொகுப்பு", en: "Gallery" },
  { id: "contact", ta: "தொடர்பு", en: "Contact" },
] as const;

const copy = {
  ta: {
    heroKicker: "ஐயப்பன் திருவடியில் பக்தியுடன்",
    heroLine: "பக்தியால் இணைவோம்.",
    heroText: "ஐயப்ப வழிபாடு, யாத்திரை மற்றும் சேவை உணர்வுக்கான பக்தர்களின் இல்லம்.",
    explore: "சபையை அறியுங்கள்",
    yatraCta: "யாத்திரை தகவல்",
    aboutEyebrow: "சபையைப் பற்றி",
    aboutTitle: "பக்தியும் பணிவும் பகிரும் சங்கமம்",
    aboutBody:
      "ஸ்ரீ ஹரிஹர புத்திரன் பக்த சபை, ஐயப்ப பக்தர்களை பக்தி, ஒற்றுமை மற்றும் சேவை உணர்வில் இணைக்கும் ஒரு ஆன்மிகத் தளம்.",
    aboutNote: "ஸ்வாமியே சரணம் ஐயப்பா",
    activityEyebrow: "பக்திப் பயணம்",
    activityTitle: "பக்தி. வழிகாட்டுதல். சேவை.",
    activityIntro: "ஐயப்ப பக்தியின் மையத்தில் பகிர்வும் ஒற்றுமையும்.",
    activities: [
      {
        title: "பக்தி வழிபாடு",
        body: "ஐயப்பன் மீது பக்தியையும் ஆன்மிக உணர்வையும் வளர்த்தல்.",
      },
      {
        title: "யாத்திரை வழிகாட்டுதல்",
        body: "சபரிமலை யாத்திரைக்கான நம்பகமான தகவல்களைப் பகிர்தல்.",
      },
      {
        title: "சமூக சேவை",
        body: "பக்தர்களிடையே அன்பு, ஒற்றுமை மற்றும் சேவை மனப்பான்மையை வளர்த்தல்.",
      },
    ],
    yatraEyebrow: "சபரிமலை யாத்திரை",
    yatraTitle: "ஒவ்வொரு அடியிலும் பக்தி.",
    yatraBody:
      "யாத்திரை தேதிகள், வழிகள் மற்றும் முன்பதிவு விவரங்கள் மாறக்கூடும். பயணத்திற்கு முன் அதிகாரப்பூர்வ சபரிமலை அறிவிப்புகளைச் சரிபார்க்கவும்.",
    yatraReminder: "பயணத் திட்டத்திற்கு அதிகாரப்பூர்வ அறிவிப்புகளையே பின்பற்றுங்கள்.",
    imageCaption: "புனித பதினெட்டுப் படிகளின் ஆன்மிகக் கலைப்படைப்பு",
    eventsEyebrow: "சபை அறிவிப்புகள்",
    eventsTitle: "வரவிருக்கும் நிகழ்வுகள்",
    eventsEmpty: "அதிகாரப்பூர்வ நிகழ்வு அறிவிப்புகள் இங்கு பகிரப்படும்.",
    galleryEyebrow: "நினைவுகள்",
    galleryTitle: "சபையின் தருணங்கள்",
    galleryIntro: "சபையின் அதிகாரப்பூர்வப் புகைப்படங்கள் இங்கே இடம்பெறும்.",
    galleryPlaceholder: "அதிகாரப்பூர்வ சபைப் புகைப்படம்",
    contactEyebrow: "தொடர்பில் இருப்போம்",
    contactTitle: "சரணம் ஐயப்பா.",
    contactBody: "அதிகாரப்பூர்வ தொடர்பு விவரங்கள் சபையால் பகிரப்படும்.",
    whatsapp: "WhatsApp-இல் செய்தி அனுப்புங்கள்",
    whatsappNote: "WhatsApp-இல் பெறுநரைத் தேர்ந்தெடுக்கலாம்.",
    footerLine: "ஸ்வாமியே சரணம் ஐயப்பா",
    footerName: "ஸ்ரீ ஹரிஹர புத்திரன் பக்த சபை",
    backToTop: "மேலே செல்லுங்கள்",
  },
  en: {
    heroKicker: "In devotion at Lord Ayyappa's feet",
    heroLine: "United in devotion.",
    heroText: "A home for devotees, pilgrimage, and the spirit of selfless service.",
    explore: "Discover the Sabha",
    yatraCta: "Pilgrimage guidance",
    aboutEyebrow: "About the Sabha",
    aboutTitle: "A meeting place for devotion and service",
    aboutBody:
      "Sri Hariharaputhiran Bhaktha Sabhai brings Ayyappa devotees together through devotion, fellowship, and a spirit of service.",
    aboutNote: "Swamiye Saranam Ayyappa",
    activityEyebrow: "The path of devotion",
    activityTitle: "Devotion. Guidance. Service.",
    activityIntro: "Fellowship and care are at the heart of Ayyappa devotion.",
    activities: [
      {
        title: "Devotional worship",
        body: "Nurturing devotion to Lord Ayyappa and a reflective spiritual life.",
      },
      {
        title: "Pilgrimage guidance",
        body: "Sharing dependable information for the Sabarimala pilgrimage.",
      },
      {
        title: "Community service",
        body: "Encouraging care, fellowship, and a spirit of service among devotees.",
      },
    ],
    yatraEyebrow: "Sabarimala pilgrimage",
    yatraTitle: "Devotion in every step.",
    yatraBody:
      "Pilgrimage dates, routes, and booking details can change. Check official Sabarimala notices before travelling.",
    yatraReminder: "Use official notices when planning your pilgrimage.",
    imageCaption: "A devotional artwork of the sacred eighteen steps",
    eventsEyebrow: "Sabha announcements",
    eventsTitle: "Upcoming events",
    eventsEmpty: "Official event announcements will be shared here.",
    galleryEyebrow: "In moments",
    galleryTitle: "Life of the Sabha",
    galleryIntro: "Official Sabha photographs will be featured here.",
    galleryPlaceholder: "Official Sabha photograph",
    contactEyebrow: "Stay connected",
    contactTitle: "Saranam, Ayyappa.",
    contactBody: "Official contact details will be shared by the Sabha.",
    whatsapp: "Send a WhatsApp message",
    whatsappNote: "Choose a recipient in WhatsApp.",
    footerLine: "Swamiye Saranam Ayyappa",
    footerName: "Sri Hariharaputhiran Bhaktha Sabhai",
    backToTop: "Back to top",
  },
} as const;

const activityIcons = [Flame, Compass, Heart] as const;

function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  const [language, setLanguage] = useState<Language>("ta");
  const [menuOpen, setMenuOpen] = useState(false);
  const text = copy[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent("Swamiye Saranam Ayyappa")}`;

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-header-inner">
          <a className="site-brand" href="#home" aria-label="Sri Hariharaputhiran Bhaktha Sabhai home">
            <span className="site-brand-mark font-display" aria-hidden="true">
              ॐ
            </span>
            <span className="site-brand-copy">
              <span className="site-brand-tamil font-tamil">ஸ்ரீ ஹரிஹர புத்திரன் பக்த சபை</span>
              <span className="site-brand-english font-display">SRI HARIHARAPUTHIRAN BHAKTHA SABHAI</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label={language === "ta" ? "முதன்மை வழிசெலுத்தல்" : "Main navigation"}>
            {navigation.map((item) => (
              <a className="nav-link" href={`#${item.id}`} key={item.id}>
                <span className="nav-link-primary font-tamil">{language === "ta" ? item.ta : item.en}</span>
                <span className="nav-link-secondary">{language === "ta" ? item.en : item.ta}</span>
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <Button
              variant="ghost"
              size="sm"
              className="language-switch"
              onClick={() => setLanguage((current) => (current === "ta" ? "en" : "ta"))}
              aria-label={language === "ta" ? "Switch to English" : "தமிழுக்கு மாற்றவும்"}
              title={language === "ta" ? "Switch to English" : "தமிழுக்கு மாற்றவும்"}
            >
              <Globe2 aria-hidden="true" />
              <span>{language === "ta" ? "EN" : "தமிழ்"}</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>
        {menuOpen ? (
          <nav
            className="mobile-nav"
            id="mobile-navigation"
            aria-label={language === "ta" ? "முதன்மை வழிசெலுத்தல்" : "Main navigation"}
          >
            {navigation.map((item) => (
              <a href={`#${item.id}`} key={item.id} onClick={() => setMenuOpen(false)}>
                <span className="font-tamil">{language === "ta" ? item.ta : item.en}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </nav>
        ) : null}
      </header>

      <main lang={language} className={language === "ta" ? "font-tamil" : "font-sans"}>
        <section className="hero-section" id="home" aria-labelledby="hero-title">
          <img
            className="hero-art"
            src={ayyappaHero}
            alt="Artistic devotional portrayal of Lord Ayyappa in a Kerala temple"
            width={1536}
            height={1024}
            fetchPriority="high"
          />
          <div className="hero-wash" aria-hidden="true" />
          <div className="hero-topline" aria-hidden="true">
            <span />
            <span>SWAMIYE SARANAM AYYAPPA</span>
            <span />
          </div>
          <div className="hero-content">
            <p className="hero-kicker">
              <span className="hero-kicker-mark" aria-hidden="true">
                ✦
              </span>
              {text.heroKicker}
            </p>
            <h1 id="hero-title" className="hero-title font-tamil">
              ஸ்ரீ ஹரிஹர புத்திரன் பக்த சபை
            </h1>
            <p className="hero-name-english font-display">SRI HARIHARAPUTHIRAN BHAKTHA SABHAI</p>
            <p className="hero-line">{text.heroLine}</p>
            <p className="hero-description">{text.heroText}</p>
            <div className="hero-actions">
              <Button asChild size="lg" className="hero-button">
                <a href="#about">
                  {text.explore}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <a className="hero-secondary-link" href="#yatra">
                {text.yatraCta}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <a className="hero-scroll-cue" href="#about" aria-label={text.explore}>
            <span className="hero-scroll-icon">
              <ArrowDown aria-hidden="true" />
            </span>
            <span>{language === "ta" ? "தொடர்ந்து செல்லுங்கள்" : "Continue"}</span>
          </a>
          <span className="hero-side-note" aria-hidden="true">
            SABARIMALA · DEVOTION · SERVICE
          </span>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="section-container about-layout">
            <Reveal className="about-heading-block">
              <p className="section-eyebrow section-eyebrow--ink">{text.aboutEyebrow}</p>
              <h2 className="section-title section-title--ink font-tamil" id="about-title">
                {text.aboutTitle}
              </h2>
              <span className="gold-rule gold-rule--ink" aria-hidden="true" />
            </Reveal>
            <Reveal className="about-copy-block">
              <p className="about-copy">{text.aboutBody}</p>
              <p className="about-mantra font-display">{text.aboutNote}</p>
            </Reveal>
          </div>
          <div className="about-seal font-display" aria-hidden="true">
            <span>ॐ</span>
          </div>
        </section>

        <section className="activities-section" id="activities" aria-labelledby="activities-title">
          <div className="section-container">
            <Reveal className="section-heading">
              <p className="section-eyebrow">{text.activityEyebrow}</p>
              <h2 className="section-title font-tamil" id="activities-title">
                {text.activityTitle}
              </h2>
              <p className="section-intro">{text.activityIntro}</p>
            </Reveal>
            <div className="activity-grid">
              {text.activities.map((activity, index) => {
                const Icon = activityIcons[index] ?? Flame;
                return (
                  <Reveal className="activity-card" key={activity.title}>
                    <span className="activity-icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="activity-index font-display">0{index + 1}</span>
                    <h3 className="activity-title font-tamil">{activity.title}</h3>
                    <p className="activity-description">{activity.body}</p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="yatra-section" id="yatra" aria-labelledby="yatra-title">
          <div className="section-container yatra-layout">
            <Reveal className="yatra-image-wrap">
              <img
                src={sacredSteps}
                alt={text.imageCaption}
                width={1536}
                height={1024}
                loading="lazy"
              />
              <span className="yatra-image-caption">{text.imageCaption}</span>
            </Reveal>
            <Reveal className="yatra-copy-block">
              <p className="section-eyebrow">{text.yatraEyebrow}</p>
              <h2 className="section-title font-tamil" id="yatra-title">
                {text.yatraTitle}
              </h2>
              <p className="yatra-copy">{text.yatraBody}</p>
              <div className="yatra-reminder">
                <Footprints aria-hidden="true" />
                <p>{text.yatraReminder}</p>
              </div>
              <a className="text-link" href="#events">
                {language === "ta" ? "சபை அறிவிப்புகளைப் பார்க்க" : "See Sabha announcements"}
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </section>

        <section className="events-section" id="events" aria-labelledby="events-title">
          <div className="section-container events-layout">
            <Reveal className="events-heading">
              <p className="section-eyebrow section-eyebrow--ink">{text.eventsEyebrow}</p>
              <h2 className="section-title section-title--ink font-tamil" id="events-title">
                {text.eventsTitle}
              </h2>
            </Reveal>
            <Reveal className="events-empty-state" aria-live="polite">
              <span className="events-icon">
                <CalendarDays aria-hidden="true" />
              </span>
              <p>{text.eventsEmpty}</p>
            </Reveal>
          </div>
        </section>

        <section className="gallery-section" id="gallery" aria-labelledby="gallery-title">
          <div className="section-container">
            <Reveal className="section-heading gallery-heading">
              <p className="section-eyebrow">{text.galleryEyebrow}</p>
              <h2 className="section-title font-tamil" id="gallery-title">
                {text.galleryTitle}
              </h2>
              <p className="section-intro">{text.galleryIntro}</p>
            </Reveal>
            <div className="gallery-grid">
              {["one", "two", "three"].map((variant, index) => (
                <Reveal className={`gallery-frame gallery-frame--${variant}`} key={variant}>
                  <div className="gallery-placeholder" role="img" aria-label={text.galleryPlaceholder}>
                    <span className="gallery-placeholder-symbol">
                      <Camera aria-hidden="true" />
                    </span>
                    <span className="gallery-placeholder-count font-display">0{index + 1}</span>
                    <span className="gallery-placeholder-label">{text.galleryPlaceholder}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="section-container contact-layout">
            <Reveal className="contact-copy-block">
              <p className="section-eyebrow">{text.contactEyebrow}</p>
              <h2 className="contact-title font-tamil" id="contact-title">
                {text.contactTitle}
              </h2>
              <p className="contact-copy">{text.contactBody}</p>
            </Reveal>
            <Reveal className="contact-action-block">
              <Button asChild size="lg" className="contact-button">
                <a href={whatsappUrl} target="_blank" rel="noreferrer">
                  <MessageCircle aria-hidden="true" />
                  {text.whatsapp}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <p className="contact-note">{text.whatsappNote}</p>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-container footer-top">
          <a className="footer-brand" href="#home">
            <span className="footer-om font-display" aria-hidden="true">
              ॐ
            </span>
            <span className="font-tamil">{text.footerName}</span>
          </a>
          <p className="footer-mantra font-display">{text.footerLine}</p>
          <a className="footer-top-link" href="#home">
            <span>{text.backToTop}</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="section-container footer-bottom">
          <span>SRI HARIHARAPUTHIRAN BHAKTHA SABHAI</span>
          <span className="footer-ornament" aria-hidden="true">
            ✦
          </span>
          <span>ஸ்வாமியே சரணம் ஐயப்பா</span>
        </div>
      </footer>
    </div>
  );
}