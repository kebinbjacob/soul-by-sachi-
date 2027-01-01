import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import { stories } from '../data/stories';
import { ExhibitionPlate } from '../components/ExhibitionPlate';
import './HomePage.css';

export function HomePage() {
  return (
    <div className="page-enter home-page">
      {/* 01 / Homepage opening */}
      <section className="container home-opening" aria-label="Introduction">
        <div className="home-opening__veil" aria-hidden="true">
          <img
            src="/photos/P1500816-2.jpg"
            alt=""
            className="home-opening__veil-image"
          />
        </div>

        <div className="home-opening__content">
          <p className="eyebrow home-opening__signature">
            {siteConfig.brand.signatureLine}
          </p>

          <h1 className="serif-heading home-opening__title">
            {siteConfig.brand.tagline}
          </h1>

          <div className="prose-block home-opening__prose">
            {siteConfig.homepage.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="home-opening__closing">
              {siteConfig.homepage.closingLine}
            </p>
          </div>
        </div>
      </section>

      {/* 02 / Gallery introduction + Story catalogue */}
      <section
        className="container home-catalogue"
        aria-labelledby="gallery-intro-heading"
      >
        <div className="home-catalogue__intro">
          <h2
            id="gallery-intro-heading"
            className="serif-heading home-catalogue__heading"
          >
            {siteConfig.galleryIntro.heading}
          </h2>
          <div className="prose-block home-catalogue__prose">
            {siteConfig.galleryIntro.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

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
                  <h3 className="serif-heading story-card__title">
                    {story.title}
                  </h3>
                </div>
              </Link>
            </article>
          ))}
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
