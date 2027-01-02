import { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import {
  getAdjacentStories,
  getStoryBySlug,
  type StoryPlate,
} from '../data/stories';
import { usePageMeta } from '../hooks/usePageMeta';
import { ExhibitionPlate } from '../components/ExhibitionPlate';
import { Lightbox } from '../components/Lightbox';
import './StoryPage.css';

type SequenceRow =
  | { type: 'single'; plate: StoryPlate; index: number }
  | {
      type: 'diptych';
      left: StoryPlate;
      leftIndex: number;
      right: StoryPlate;
      rightIndex: number;
    };

function buildSequenceRows(plates: StoryPlate[]): SequenceRow[] {
  const rows: SequenceRow[] = [];
  for (let i = 0; i < plates.length; i += 1) {
    const current = plates[i];
    const next = plates[i + 1];
    if (current.pairWithNext && next) {
      rows.push({
        type: 'diptych',
        left: current,
        leftIndex: i + 1,
        right: next,
        rightIndex: i + 2,
      });
      i += 1;
    } else {
      rows.push({
        type: 'single',
        plate: current,
        index: i + 1,
      });
    }
  }
  return rows;
}

export function StoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const story = getStoryBySlug(slug);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  usePageMeta({
    title: story
      ? `${story.title} — ${siteConfig.brand.name}`
      : `${siteConfig.brand.name} — ${siteConfig.brand.signatureLine}`,
    description: story ? story.poetry : siteConfig.brand.tagline,
    path: story ? `/story/${story.slug}` : '/',
    image: story?.cover.src ?? siteConfig.defaultOgImage,
    type: 'article',
  });

  const sequenceRows = useMemo(() => {
    if (!story) return [];
    return buildSequenceRows(story.plates.slice(1));
  }, [story]);

  if (!story) {
    return <Navigate to="/" replace />;
  }

  const heroPlate = story.plates[0];
  const isPortraitHero =
    heroPlate?.aspectRatio === '3/4' || heroPlate?.aspectRatio === '4/5';
  const { previous, next } = getAdjacentStories(story.slug);

  return (
    <article className="page-enter story-page" aria-labelledby="story-title">
      <div className="container">
        <div className="story-page__top-nav">
          <Link to="/" className="story-page__back">
            <span aria-hidden="true">&larr;</span> Back to gallery
          </Link>
        </div>

        <header className="story-page__header">
          <p className="eyebrow">Story {story.index}</p>
          <h1 id="story-title" className="serif-heading story-page__title">
            {story.title}
          </h1>
          <p className="story-page__poetry">{story.poetry}</p>
        </header>

        {heroPlate && (
          <div
            className={`story-page__hero ${
              isPortraitHero ? 'story-page__hero--portrait' : ''
            }`}
          >
            <ExhibitionPlate
              src={heroPlate.src}
              alt={heroPlate.alt}
              aspectRatio={heroPlate.aspectRatio}
              tone={heroPlate.tone}
              label={heroPlate.plateNumber}
              priority
              onClick={() => setLightboxIndex(0)}
            />
          </div>
        )}

        <div className="story-page__sequence">
          {sequenceRows.map((row) => {
            if (row.type === 'diptych') {
              return (
                <div key={row.left.id} className="story-sequence__diptych">
                  <ExhibitionPlate
                    src={row.left.src}
                    alt={row.left.alt}
                    aspectRatio={row.left.aspectRatio}
                    tone={row.left.tone}
                    label={row.left.plateNumber}
                    onClick={() => setLightboxIndex(row.leftIndex)}
                  />
                  <ExhibitionPlate
                    src={row.right.src}
                    alt={row.right.alt}
                    aspectRatio={row.right.aspectRatio}
                    tone={row.right.tone}
                    label={row.right.plateNumber}
                    onClick={() => setLightboxIndex(row.rightIndex)}
                  />
                </div>
              );
            }

            return (
              <div
                key={row.plate.id}
                className={`story-sequence__item story-sequence__item--${row.plate.placement}`}
              >
                <ExhibitionPlate
                  src={row.plate.src}
                  alt={row.plate.alt}
                  aspectRatio={row.plate.aspectRatio}
                  tone={row.plate.tone}
                  label={row.plate.plateNumber}
                  onClick={() => setLightboxIndex(row.index)}
                />
              </div>
            );
          })}
        </div>

        <nav className="story-page__bottom-nav" aria-label="Story navigation">
          <Link to="/" className="story-page__back">
            <span aria-hidden="true">&larr;</span> Back to gallery
          </Link>

          <div className="story-page__adjacent">
            {previous && (
              <Link
                to={`/story/${previous.slug}`}
                className="story-page__adj-link"
              >
                <span className="story-page__adj-label">Previous story</span>
                <span className="serif-heading story-page__adj-title">
                  {previous.title}
                </span>
              </Link>
            )}
            {next && (
              <Link
                to={`/story/${next.slug}`}
                className="story-page__adj-link story-page__adj-link--next"
              >
                <span className="story-page__adj-label">Next story</span>
                <span className="serif-heading story-page__adj-title">
                  {next.title}
                </span>
              </Link>
            )}
          </div>
        </nav>
      </div>

      <Lightbox
        plates={story.plates}
        activeIndex={lightboxIndex}
        storyTitle={story.title}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </article>
  );
}
