"use client";

import Image from "next/image";
import Link from "next/link";
import { getPlantBySlug } from "../data/plants";

const featuredStories = [
  {
    name: "Arabian Jasmine",
    quote: "A letter written in fragrance. I bloom quietly by day and release my sweetest scent after dusk, a reminder that patience has its own perfume.",
    care: { light: "Full sun to bright indirect light", water: "Keep soil evenly moist", soil: "Rich, well-draining loamy soil" },
    image: getPlantBySlug("arabian-jasmine")!.image,
    slug: "arabian-jasmine",
  },
  {
    name: "Rain Lily",
    quote: "I am proof that beauty can arrive without warning. After the rain falls, I rise — a small, upward-facing hope you didn't know you were waiting for.",
    care: { light: "Full sun to partial shade", water: "Regular during growing season", soil: "Well-draining sandy loam" },
    image: getPlantBySlug("rain-lily")!.image,
    slug: "rain-lily",
  },
  {
    name: "Snake Plant",
    quote: "Resilience personified. Thrives on neglect and purifies your air while you sleep.",
    care: { light: "Low to bright indirect light", water: "Every 2-3 weeks", soil: "Well-draining cactus mix" },
    image: getPlantBySlug("snake-plant")!.image,
    slug: "snake-plant",
  },
];

export default function LettersFromNature() {
  return (
    <section className="py-16 px-margin-desktop" aria-labelledby="stories-heading">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2
            id="stories-heading"
            className="text-headline-md font-heading mb-4"
          >
            Letters from Nature
          </h2>
          <p className="text-script-lg text-secondary">
            Every plant has a story. Read them.
          </p>
        </div>
        <div className="bg-surface-container-lowest rounded-2xl p-5 md:p-8 lg:p-12">
          <div className="space-y-8">
            {featuredStories.map((story, index) => (
              <article
                key={story.name}
                className={`flex flex-col md:flex-row gap-8 p-4 md:p-6 bg-surface-container-low rounded-xl animate-fade-in-up border border-outline-variant/50 ${
                  index % 2 === 1 ? "md:flex-row-reverse" : ""
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative flex-shrink-0 w-full md:w-1/2 rounded-lg overflow-hidden" style={{ minHeight: "280px" }}>
                  <Image
                    src={story.image}
                    alt={story.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={index < 2}
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent"></div>
                </div>
                <div className="flex-1 flex flex-col justify-center p-4 md:p-8">
                  <h3 className="text-headline-md font-heading text-primary mb-4">{story.name}</h3>
                  <p className="text-script-lg text-secondary mb-6 italic">"{story.quote}"</p>
                  <Link
                    href={`/plants/${story.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary font-body font-medium text-label-md uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-200 active:scale-95 rounded-none self-start"
                  >
                    GROW ME
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-12 animate-fade-in-up">
            <Link
              href="/stories"
              className="inline-flex items-center gap-2 px-8 py-3 border-2 border-primary text-primary font-body font-medium text-label-md uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-200 active:scale-95 rounded-none"
            >
              SEE ALL STORIES
              <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}