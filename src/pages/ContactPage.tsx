import { siteConfig } from '../data/siteConfig';
import './ContactPage.css';

export function ContactPage() {
  const { contactPage } = siteConfig;

  return (
    <section
      className="page-enter container contact-page"
      aria-labelledby="contact-heading"
    >
      <div className="contact-page__inner">
        <p className="eyebrow contact-page__eyebrow">Contact</p>
        <h1 id="contact-heading" className="serif-heading contact-page__title">
          {contactPage.heading}
        </h1>

        <div className="prose-block contact-page__prose">
          {contactPage.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="contact-page__attribution">{contactPage.attribution}</p>
        </div>

        <div className="contact-page__channels" aria-label="Direct contact">
          <a
            href={`mailto:${contactPage.channels.email}`}
            className="contact-page__channel"
          >
            <span className="contact-page__channel-label">Email</span>
            <span className="contact-page__channel-value">
              {contactPage.channels.email}
            </span>
          </a>
          <span className="contact-page__separator" aria-hidden="true">
            &middot;
          </span>
          <a
            href={contactPage.channels.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="contact-page__channel"
          >
            <span className="contact-page__channel-label">Instagram</span>
            <span className="contact-page__channel-value">
              {contactPage.channels.instagramHandle}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
