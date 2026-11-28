import { useEffect, useRef, useState } from "react";
import {
  CircuitBoard,
  Cpu,
  Github,
  Linkedin,
  Mail,
  Radio,
  Wifi,
  BookOpenCheck,
} from "lucide-react";
import { FadeIn } from "./components/FadeIn";
import { ScrollWordReveal } from "./components/ScrollWordReveal";
import { Magnet } from "./components/Magnet";
import { Navbar } from "./components/Navbar";
import { CertificateMarquee } from "./components/CertificateMarquee";
import { CertificateModal } from "./components/CertificateModal";
import { CountUp } from "./components/CountUp";
import { Placeholder } from "./components/Placeholder";
import { ContactButton, GhostButton } from "./components/Buttons";
import { ProjectCard } from "./components/ProjectCard";
import { ScrollTimeline } from "./components/ScrollTimeline";
import { profile } from "./data/profile";
import { skills } from "./data/skills";
import { projects } from "./data/projects";
import { activities } from "./data/activities";
import { education } from "./data/education";
import { competitive } from "./data/competitive";
import { openSource, openSourceIntro } from "./data/openSource";
import { hardware, type HardwareGalleryItem } from "./data/hardware";
import { certificates, type Certificate } from "./data/certificates";
import { competitiveLabels, copy } from "./data/siteContent";

const hardwareIcons = [Cpu, Radio, CircuitBoard, Wifi];

function HardwareGalleryCard({ item }: { item: HardwareGalleryItem }) {
  const [imageUnavailable, setImageUnavailable] = useState(false);

  return (
    <FadeIn className="robotics-gallery-item">
      <figure>
        {item.src && !imageUnavailable ? (
          <img
            src={item.src}
            alt={item.caption}
            className="robotics-gallery-image"
            onError={() => setImageUnavailable(true)}
          />
        ) : (
          <Placeholder
            label={copy.experimentPlaceholder}
            className="robotics-gallery-placeholder"
          />
        )}
        <figcaption>{item.caption}</figcaption>
      </figure>
    </FadeIn>
  );
}

function Hero() {
  const [firstName, ...remainingName] = profile.name.split(" ");

  return (
    <section className="hero-section" id="home">
      {profile.photo && (
        <div className="hero-backdrop" aria-hidden="true">
          <img src={profile.photo} alt="" />
        </div>
      )}
      <div className="hero-glow" aria-hidden="true" />
      <FadeIn y={-20}>
        <Navbar />
      </FadeIn>
      <div className="hero-content">
        <FadeIn delay={0.35} y={0}>
          <h1 className="hero-heading hero-name">
            <span>{firstName}</span>
            <span>{remainingName.join(" ")}</span>
          </h1>
        </FadeIn>
        <FadeIn delay={0.2} y={0} className="hero-photo-col">
          <Magnet className="hero-magnet">
            {profile.photo ? (
              <img src={profile.photo} alt={profile.name} className="hero-photo" />
            ) : (
              <Placeholder
                label={copy.photoPlaceholder}
                className="hero-photo"
              />
            )}
          </Magnet>
        </FadeIn>
        <FadeIn delay={0.5} y={0} className="hero-marquee-enter">
          <CertificateMarquee />
        </FadeIn>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section section-pad" id="about">
      <FadeIn>
        <span className="eyebrow">01 / A little about me</span>
        <h2 className="hero-heading display-heading">{copy.aboutHeading}</h2>
      </FadeIn>
      <ScrollWordReveal text={profile.about} className="about-copy" />
    </section>
  );
}

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-inner">
        <FadeIn>
          <span className="eyebrow">02 / Building blocks</span>
          <h2>{copy.skillsHeading}</h2>
          <p className="skills-note">{copy.skillsNote}</p>
        </FadeIn>
        <div className="skills-groups">
          <FadeIn className="skill-group">
            <h3>{copy.knownHeading}</h3>
            <div className="skill-card-grid">
              {skills.known.map((skill, index) => (
                <FadeIn
                  className={`skill-card skill-card-known${skill.name === "Python" ? " skill-card-primary" : ""}`}
                  key={skill.name}
                  delay={index * 0.05}
                >
                  <div className="skill-card-heading">
                    <h4>{skill.name}</h4>
                    <small className="skill-status">Learned</small>
                  </div>
                  <ul className="skill-points">
                    {skill.points.map((point, pointIndex) => (
                      <li
                        className={point === "To be added" ? "skill-point-placeholder" : undefined}
                        key={`${point}-${pointIndex}`}
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.12} className="skill-group">
            <h3>
              <BookOpenCheck size={19} aria-hidden="true" />
              {copy.learningHeading}
            </h3>
            <div className="skill-card-grid">
              {skills.learning.map((skill, index) => (
                <FadeIn
                  className="skill-card skill-card-learning"
                  key={skill.name}
                  delay={index * 0.05}
                >
                  <div className="skill-card-heading">
                    <h4>{skill.name}</h4>
                    <small className="skill-status">
                      <BookOpenCheck size={13} aria-hidden="true" />
                      In progress
                    </small>
                  </div>
                  <ul className="skill-points">
                    {skill.points.map((point, pointIndex) => (
                      <li
                        className={point === "To be added" ? "skill-point-placeholder" : undefined}
                        key={`${point}-${pointIndex}`}
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
        </div>
        <FadeIn className="next-skills">
          <div>
            <h3>{copy.nextSkillsHeading}</h3>
            <p>{copy.nextSkillsNote}</p>
          </div>
          <ul className="next-skills-list">
            {skills.next.map((item, index) => (
              <li
                className={item === "To be added" ? "next-skill-placeholder" : undefined}
                key={`${item}-${index}`}
              >
                {item}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}

function Projects() {
  const cards = [...projects, undefined];
  return (
    <section className="projects-section" id="projects">
      <div className="section-pad projects-heading">
        <FadeIn>
          <span className="eyebrow">03 / Selected work</span>
          <h2 className="hero-heading">{copy.projectsHeading}</h2>
        </FadeIn>
      </div>
      <div className="projects-list">
        {cards.map((project, index) => (
          <ProjectCard
            key={project?.name ?? "more-projects"}
            project={project}
            index={index}
            total={cards.length}
          />
        ))}
      </div>
    </section>
  );
}

function Competitive() {
  const values: Record<string, string | number | null> = {
    handle: competitive.handle || null,
    rating: competitive.rating,
    solved: competitive.solved,
    maxRating: competitive.maxRating,
  };
  const availableStats = competitiveLabels.filter(({ key }) => {
    const value = values[key];
    return value !== null && value !== "";
  });
  const journeyText = competitive.journey || copy.journeyPlaceholder;

  return (
    <section className="competitive-section section-pad" id="competitive">
      <FadeIn>
        <span className="eyebrow">04 / Problem solving</span>
        <h2 className="hero-heading section-heading">{copy.competitiveHeading}</h2>
      </FadeIn>
      <FadeIn className="competitive-banner">
        <div className="competitive-count">
          <CountUp value={competitive.currentPractice.count} />
        </div>
        <div className="competitive-banner-copy">
          <h3>{competitive.currentPractice.description}</h3>
          <p>{competitive.currentPractice.context}</p>
        </div>
      </FadeIn>
      {availableStats.length > 0 && (
        <div className="stats-grid">
          {availableStats.map(({ key, label }) => (
            <FadeIn className="stat-tile" key={key}>
              <span>{label}</span>
              <strong>{values[key]}</strong>
            </FadeIn>
          ))}
        </div>
      )}
      {competitive.profileUrl && (
        <GhostButton href={competitive.profileUrl}>{copy.codeforcesLabel}</GhostButton>
      )}
      <div className="practice-section">
        <FadeIn>
          <h3 className="competitive-subheading">{competitive.practiceHeading}</h3>
        </FadeIn>
        <div className="practice-cards">
          {competitive.practiceSteps.map((step, index) => (
            <FadeIn className="practice-card" key={step.title} delay={index * 0.08}>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </FadeIn>
          ))}
        </div>
      </div>
      <FadeIn className="next-up-strip">
        <h3>{competitive.nextUpHeading}</h3>
        <ul>
          {competitive.nextUp.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </FadeIn>
      <FadeIn className="journey-block">
        <span className="eyebrow">{copy.journeyHeading}</span>
        <ScrollWordReveal
          text={journeyText}
          className="competitive-journey-copy"
        />
        <ul className="journey-principles">
          {competitive.journeyPrinciples.map((principle) => (
            <li key={principle}>{principle}</li>
          ))}
        </ul>
      </FadeIn>
    </section>
  );
}

function OpenSource() {
  return (
    <section className="opensource-section section-pad" id="open-source">
      <FadeIn>
        <span className="eyebrow">05 / In the community</span>
        <h2 className="hero-heading section-heading">{copy.openSourceHeading}</h2>
      </FadeIn>
      <div className="opensource-intro">
        <GhostButton href={profile.github}>GitHub profile</GhostButton>
        <ScrollWordReveal text={openSourceIntro} className="opensource-intro-copy" />
      </div>
      <ScrollTimeline>
        {openSource.map((contribution, index) => (
          <div
            className="contribution-timeline-item"
            key={contribution.prNumber}
          >
            <FadeIn className="contribution-card" delay={index * 0.04}>
              <div className="contribution-top">
                <span className="contribution-number">#{contribution.prNumber}</span>
                <span className="contribution-status">{contribution.status}</span>
              </div>
              <div className="contribution-title" role="heading" aria-level={3}>
                <ScrollWordReveal
                  text={contribution.title}
                  className="contribution-title-text"
                />
              </div>
              <ScrollWordReveal
                text={contribution.description}
                className="contribution-description"
              />
              <ul className="contribution-tags">
                <li>Fixes #{contribution.issue}</li>
                {contribution.tests && <li>{contribution.tests}</li>}
                <li>{contribution.repo}</li>
              </ul>
              <GhostButton href={contribution.prUrl}>View PR</GhostButton>
            </FadeIn>
          </div>
        ))}
      </ScrollTimeline>
    </section>
  );
}

function Activities() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const certificatesByImage = new Map(
    certificates.map((certificate) => [certificate.image, certificate]),
  );

  return (
    <section className="activities-section section-pad" id="activities">
      <FadeIn>
        <span className="eyebrow">07 / Activities</span>
        <h2 className="hero-heading section-heading">{copy.activitiesHeading}</h2>
      </FadeIn>
      <div className="activities-grid">
        {activities.map((activity, index) => {
          const certificate = activity.certificateImage
            ? certificatesByImage.get(activity.certificateImage)
            : undefined;

          return (
            <FadeIn
              className="activity-card"
              key={activity.title}
              delay={index * 0.06}
            >
              <h3>{activity.title}</h3>
              {activity.subtitle && (
                <p className="activity-subtitle">{activity.subtitle}</p>
              )}
              <p className="activity-text">{activity.text}</p>
              {certificate && (
                <button
                  className="ghost-button activity-certificate-button"
                  type="button"
                  onClick={(event) => {
                    triggerRef.current = event.currentTarget;
                    setSelectedCertificate(certificate);
                  }}
                >
                  View certificate
                </button>
              )}
            </FadeIn>
          );
        })}
      </div>
      {selectedCertificate && (
        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
          restoreFocusRef={triggerRef}
        />
      )}
    </section>
  );
}

function Education() {
  return (
    <section className="education-section section-pad" id="education">
      <FadeIn>
        <span className="eyebrow">06 / Education</span>
        <h2 className="hero-heading section-heading">{copy.educationHeading}</h2>
      </FadeIn>
      <FadeIn className="education-card">
        <h3>{education.college}</h3>
        <p>{education.course}</p>
      </FadeIn>
      <ul className="education-point-grid">
        {education.points.map((point, index) => (
          <li className="education-point-item" key={point}>
            <FadeIn
              className="education-point-card"
              delay={index * 0.18}
              duration={0.55}
              y={16}
              scale={0.96}
            >
              <span className="education-point-dot" aria-hidden="true" />
              <span>{point}</span>
            </FadeIn>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Robotics() {
  return (
    <section className="robotics-section section-pad" id="robotics">
      <FadeIn>
        <span className="eyebrow">08 / Curiosity in action</span>
        <h2 className="hero-heading section-heading">{copy.roboticsHeading}</h2>
        <p className="section-intro">{copy.roboticsNote}</p>
      </FadeIn>
      <div className="robotics-layout">
        <div className="hardware-grid">
          {hardware.items.map((item, index) => {
            const Icon = hardwareIcons[index % hardwareIcons.length];
            return (
              <FadeIn className="hardware-card" key={item} delay={index * 0.07}>
                <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                <span>{item}</span>
              </FadeIn>
            );
          })}
        </div>
        <div className="robotics-gallery">
          {hardware.gallery.length ? (
            hardware.gallery.map((item, index) => (
              <HardwareGalleryCard item={item} key={`${item.src}-${index}`} />
            ))
          ) : (
            <Placeholder
              label={copy.experimentPlaceholder}
              className="robotics-gallery-empty"
            />
          )}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const copyTimerRef = useRef<ReturnType<typeof window.setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    },
    [],
  );

  const showCopyFeedback = (state: "copied" | "failed") => {
    setCopyState(state);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => setCopyState("idle"), 2000);
  };

  const copyEmail = async () => {
    if (!navigator.clipboard?.writeText) {
      showCopyFeedback("failed");
      return;
    }
    try {
      await navigator.clipboard.writeText(profile.email);
      showCopyFeedback("copied");
    } catch {
      showCopyFeedback("failed");
    }
  };

  const socialIcons = { mail: Mail, linkedin: Linkedin, github: Github };

  return (
    <footer className="contact-section section-pad" id="contact">
      <FadeIn className="contact-content">
        <span className="eyebrow">09 / Say hello</span>
        <h2 className="hero-heading">{copy.contactHeading}</h2>
        <div className="contact-cards">
          {profile.socialLinks.map((social, index) => {
            const Icon = socialIcons[social.icon];
            const isEmail = social.icon === "mail";
            return (
              <FadeIn
                className="contact-card"
                key={social.label}
                delay={index * 0.1}
              >
                <a
                  className="contact-card-link"
                  href={social.href}
                  target={isEmail ? undefined : "_blank"}
                  rel={isEmail ? undefined : "noopener noreferrer"}
                >
                  <Icon size={25} aria-hidden="true" />
                  <span>{social.text}</span>
                </a>
                {isEmail && (
                  <button
                    className="copy-email-button"
                    type="button"
                    aria-live="polite"
                    onClick={copyEmail}
                  >
                    {copyState === "copied"
                      ? "Copied"
                      : copyState === "failed"
                        ? "Copy failed"
                        : "Copy"}
                  </button>
                )}
              </FadeIn>
            );
          })}
        </div>
        <ContactButton
          href={profile.email ? `mailto:${profile.email}` : ""}
          label="Contact Me"
        />
        {profile.socialLinks.length > 0 && (
          <div className="social-links">
            {profile.socialLinks.map(({ label, href, icon }) => {
              const Icon = socialIcons[icon];
              return (
              <a
                href={href}
                key={label}
                aria-label={label}
                target={href.startsWith("mailto:") ? undefined : "_blank"}
                rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              >
                <Icon size={19} />
              </a>
              );
            })}
          </div>
        )}
      </FadeIn>
      <div className="footer-bottom">
        <span>{profile.name}</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="main-wrapper">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Competitive />
      <OpenSource />
      <Education />
      <Activities />
      <Robotics />
      <Contact />
    </main>
  );
}
