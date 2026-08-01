"use client";

import Image from "next/image";
import Link from "next/link";

const localImages = [
  "/assets/300.jpeg",
  "/assets/450.jpeg",
  "/assets/500.jpeg",
  "/assets/650.jpeg",
  "/assets/gifts.jpeg",
  "/assets/gift-box.jpeg",
  "/assets/banner.jpeg",
  "/assets/indoor_plants.jpeg",
  "/assets/air_purifyng.jpeg",
  "/assets/low_maintainance.jpeg",
  "/assets/rare_imported.jpeg",
];

const plantStories = [
  {
    name: "Moss Rose",
    quote: "I am Moss Rose. I remind you that every season has beauty. Grow with patience, care for life, and never stop blooming.",
    care: { light: "Bright light", water: "Water only when needed", soil: "Well-draining soil", airflow: "Healthy airflow", fertilizer: "Occasional fertilizer" },
    image: localImages[0],
    slug: "moss-rose",
  },
  {
    name: "Madagascar Periwinkle",
    quote: "I am Madagascar Periwinkle. I remind you that every season has beauty. Grow with patience, care for life, and never stop blooming.",
    care: { light: "Bright light", water: "Water only when needed", soil: "Well-draining soil", airflow: "Healthy airflow", fertilizer: "Occasional fertilizer" },
    image: localImages[1],
    slug: "madagascar-periwinkle",
  },
  {
    name: "Rain Lily",
    quote: "I am Rain Lily. I remind you that every season has beauty. Grow with patience, care for life, and never stop blooming.",
    care: { light: "Bright light", water: "Water only when needed", soil: "Well-draining soil", airflow: "Healthy airflow", fertilizer: "Occasional fertilizer" },
    image: localImages[2],
    slug: "rain-lily",
  },
  {
    name: "Dianthus",
    quote: "I am Dianthus. I remind you that every season has beauty. Grow with patience, care for life, and never stop blooming.",
    care: { light: "Bright light", water: "Water only when needed", soil: "Well-draining soil", airflow: "Healthy airflow", fertilizer: "Occasional fertilizer" },
    image: localImages[3],
    slug: "dianthus",
  },
  {
    name: "Cockscomb",
    quote: "I am Cockscomb. I remind you that every season has beauty. Grow with patience, care for life, and never stop blooming.",
    care: { light: "Bright light", water: "Water only when needed", soil: "Well-draining soil", airflow: "Healthy airflow", fertilizer: "Occasional fertilizer" },
    image: localImages[4],
    slug: "cockscomb",
  },
  {
    name: "Mini Rose",
    quote: "I am Mini Rose. I remind you that every season has beauty. Grow with patience, care for life, and never stop blooming.",
    care: { light: "Bright light", water: "Water only when needed", soil: "Well-draining soil", airflow: "Healthy airflow", fertilizer: "Occasional fertilizer" },
    image: localImages[5],
    slug: "mini-rose",
  },
  {
    name: "Succulent",
    quote: "I am Succulent. I remind you that every season has beauty. Grow with patience, care for life, and never stop blooming.",
    care: { light: "Bright light", water: "Water only when needed", soil: "Well-draining soil", airflow: "Healthy airflow", fertilizer: "Occasional fertilizer" },
    image: localImages[6],
    slug: "succulent",
  },
  {
    name: "Bunny Ear Cactus",
    quote: "I am Bunny Ear Cactus. I remind you that every season has beauty. Grow with patience, care for life, and never stop blooming.",
    care: { light: "Bright light", water: "Water only when needed", soil: "Well-draining soil", airflow: "Healthy airflow", fertilizer: "Occasional fertilizer" },
    image: localImages[7],
    slug: "bunny-ear-cactus",
  },
  {
    name: "Marble Queen Pothos",
    quote: "I am Marble Queen Pothos. I remind you that every season has beauty. Grow with patience, care for life, and never stop blooming.",
    care: { light: "Bright, indirect light", water: "1-2 times per week", soil: "Well-draining soil", airflow: "Healthy airflow", fertilizer: "Occasional fertilizer" },
    image: localImages[8],
    slug: "marble-queen-pothos",
  },
  {
    name: "Syngonium",
    quote: "I am Syngonium. I remind you that every season has beauty. Grow with patience, care for life, and never stop blooming.",
    care: { light: "Bright, indirect light", water: "1-2 times per week", soil: "Well-draining soil", airflow: "Healthy airflow", fertilizer: "Occasional fertilizer" },
    image: localImages[9],
    slug: "syngonium",
  },
  {
    name: "Spider Plant",
    quote: "I am Spider Plant. I remind you that every season has beauty. Grow with patience, care for life, and never stop blooming.",
    care: { light: "Bright, indirect light", water: "1-2 times per week", soil: "Well-draining soil", airflow: "Healthy airflow", fertilizer: "Occasional fertilizer" },
    image: localImages[10],
    slug: "spider-plant",
  },
  {
    name: "Lucky Bamboo",
    quote: "I am Lucky Bamboo. I remind you that every season has beauty. Grow with patience, care for life, and never stop blooming.",
    care: { light: "Bright, indirect light", water: "Keep roots in water", soil: "Well-draining soil or water", airflow: "Healthy airflow", fertilizer: "Occasional fertilizer" },
    image: localImages[0],
    slug: "lucky-bamboo",
  },
  {
    name: "Arabian Jasmine",
    quote: "I am Arabian Jasmine. I remind you that every season has beauty. Grow with patience, care for life, and never stop blooming.",
    care: { light: "Bright, direct light", water: "1-2 times per week", soil: "Well-draining soil", airflow: "Healthy airflow", fertilizer: "Occasional fertilizer" },
    image: localImages[1],
    slug: "arabian-jasmine",
  },
  {
    name: "Snake Plant",
    quote: "I am Snake Plant. I remind you that every season has beauty. Grow with patience, care for life, and never stop blooming.",
    care: { light: "Low to bright indirect light", water: "Every 2-3 weeks", soil: "Well-draining soil", airflow: "Healthy airflow", fertilizer: "Occasional fertilizer" },
    image: localImages[2],
    slug: "snake-plant",
  },
  {
    name: "Yellow Allamanda",
    quote: "I am Yellow Allamanda. I remind you that every season has beauty. Grow with patience, care for life, and never stop blooming.",
    care: { light: "Bright, direct light", water: "1-2 times per week", soil: "Well-draining soil", airflow: "Healthy airflow", fertilizer: "Occasional fertilizer" },
    image: localImages[3],
    slug: "yellow-allamanda",
  },
];

export default function StoriesPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="px-margin-desktop py-4 bg-surface/50 backdrop-blur-sm border-b border-outline-variant/30" aria-label="Breadcrumb">
        <ol className="max-w-container-max mx-auto flex items-center gap-2 text-sm">
          <li>
            <Link href="/" className="text-secondary hover:text-primary transition-colors">Home</Link>
          </li>
          <li className="text-secondary">/</li>
          <li className="text-primary font-medium">Plant Stories</li>
        </ol>
      </nav>

      <main className="max-w-container-max mx-auto px-margin-desktop py-16">
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-display-lg text-display-lg-mobile font-heading text-primary mb-4">Letters from Nature</h1>
          <p className="text-script text-secondary">Every plant has a story. Read them all.</p>
        </div>

        <div className="space-y-8">
          {plantStories.map((story, index) => (
            <article
              key={story.name}
              className={`flex flex-col md:flex-row gap-8 p-6 bg-surface-container-low rounded-2xl animate-fade-in-up border border-outline-variant/50 ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="relative flex-shrink-0 w-full md:w-1/2 rounded-xl overflow-hidden" style={{ minHeight: "300px" }}>
                <Image
                  src={story.image}
                  alt={story.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority={index < 3}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent"></div>
              </div>
              <div className="flex-1 flex flex-col justify-center p-4 md:p-8">
                <h2 className="text-headline-md font-heading text-primary mb-4">{story.name}</h2>
                <p className="text-script-lg text-secondary mb-6 italic">"{story.quote}"</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="px-4 py-1.5 bg-primary/10 text-primary text-label-sm font-body font-medium rounded-full border border-primary/20">
                    Light: {story.care.light}
                  </span>
                  <span className="px-4 py-1.5 bg-primary/10 text-primary text-label-sm font-body font-medium rounded-full border border-primary/20">
                    Water: {story.care.water}
                  </span>
                  <span className="px-4 py-1.5 bg-primary/10 text-primary text-label-sm font-body font-medium rounded-full border border-primary/20">
                    Soil: {story.care.soil}
                  </span>
                </div>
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
      </main>
    </div>
  );
}