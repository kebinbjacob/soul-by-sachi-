import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { stories } from '../data/stories';
import { usePageMeta } from '../hooks/usePageMeta';
import { ExhibitionPlate } from '../components/ExhibitionPlate';
import './HomePage.css';

export function HomePage() {
  usePageMeta({
    title: `${siteConfig.brand.name} — ${siteConfig.brand.signatureLine}`,
    description: `A personal fine-art newborn photography gallery. ${siteConfig.brand.tagline}`,
    path: '/',
  });

  return (
    <div className="page-enter home-page">
      {/* Minimal opening & immediate story catalogue */}
      <section className="container home-catalogue" aria-label="Story catalogue">
        <header className="home-catalogue__header">
          <p className="eyebrow home-catalogue__signature">
            {siteConfig.brand.signatureLine}
          </p>
          <h1 className="serif-heading home-catalogue__title">
            {siteConfig.brand.tagline}
          </h1>
        </header>

        <div className="story-grid" role="list">
          {stories.map((story, idx) => (
            <article
              key={story.slug}
              role="listitem"
              className={`story-card ${
                idx % 2 === 1 ? 'story-card--staggered' : ''
              }`}
            >
              <Link to={`/story/${story.slug}`} className="story-card__link">
                <ExhibitionPlate
                  src={story.cover.src}
                  alt={story.cover.alt}
                  aspectRatio={story.cover.aspectRatio}
                  tone={story.cover.tone}
                  label={`${story.index} · Cover`}
                  priority={idx < 2}
                />
                <div className="story-card__meta">
                  <span className="story-card__index">{story.index}</span>
                  <h2 className="serif-heading story-card__title">
                    {story.title}
                  </h2>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Quiet exhibition preface & gallery introduction */}
      <section
        className="container home-notes"
        aria-labelledby="gallery-intro-heading"
      >
        <div className="home-notes__grid">
          <div className="home-notes__aside">
            <p className="eyebrow">Exhibition Note</p>
            <h2
              id="gallery-intro-heading"
              className="serif-heading home-notes__heading"
            >
              {siteConfig.galleryIntro.heading}
            </h2>
          </div>

          <div className="prose-block home-notes__prose">
            {siteConfig.homepage.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {siteConfig.galleryIntro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="home-notes__closing">
              {siteConfig.homepage.closingLine}
            </p>
          </div>
        </div>
      </section>

      {/* 03 / Artist's statement */}
      <section
        className="container home-statement"
        aria-labelledby="artist-statement-heading"
      >
        <div className="home-statement__grid">
          <div className="home-statement__aside">
            <p className="eyebrow">{siteConfig.artistStatement.label}</p>
            <h2
              id="artist-statement-heading"
              className="serif-heading home-statement__heading"
            >
              {siteConfig.artistStatement.heading}
            </h2>
          </div>

          <div className="prose-block home-statement__prose">
            {siteConfig.artistStatement.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="home-statement__attribution">
              {siteConfig.artistStatement.attribution}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
