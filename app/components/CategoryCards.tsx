"use client";

import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    title: "Indoor Plants",
    description: "Bring nature inside",
    image: "/assets/indoor_plants.jpeg",
    alt: "A lush indoor plant with vibrant green leaves in a minimalist ceramic pot, soft natural lighting against a clean background.",
    href: "/plants?category=Indoor",
  },
  {
    title: "Air Purifying",
    description: "Breathe fresh, live healthy",
    image: "/assets/air_purifyng.jpeg",
    alt: "A striking Sansevieria plant with tall architectural leaves in a modern interior setting, bright clear lighting highlighting leaf patterns.",
    href: "/plants?category=Air+Purifying",
  },
  {
    title: "Low Maintenance",
    description: "Beautifully easy",
    image: "/assets/low_maintainance.jpeg",
    alt: "A collection of small succulents and hardy indoor plants on a rustic wooden shelf, warm golden lighting evoking cozy low-maintenance lifestyle.",
    href: "/plants?category=Low+Maintenance",
  },
  {
    title: "Rare & Imported",
    description: "Unique & exclusive",
    image: "/assets/rare_imported.jpeg",
    alt: "A rare variegated Monstera Albo with stunning white and green leaves, crisp detailed lighting showcasing unique biological patterns.",
    href: "/plants",
  },
];

export default function CategoryCards() {
  return (
    <section className="py-24 bg-surface px-margin-desktop" aria-labelledby="categories-heading">
      <div className="max-w-container-max mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2
            id="categories-heading"
            className="text-headline-md font-heading mb-4"
          >
            Find the Perfect Plant
          </h2>
          <p className="text-script-xl text-secondary">
            For every space. For every story. For every you.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter max-w-[1000px] mx-auto">
          {categories.map((category, index) => (
            <Link
              key={category.title}
              href={category.href}
              className="card-category group cursor-pointer animate-fade-in-up block"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="aspect-[4/5] overflow-hidden mb-4 relative">
                <Image
                  src={category.image}
                  alt={category.alt}
                  fill
                  className="card-category-image w-full h-full object-cover"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw"
                />
                <div className="card-category-overlay absolute inset-0 bg-primary/0" aria-hidden="true"></div>
              </div>
              <h3 className="text-headline-sm font-heading text-primary text-sm">
                {category.title}
              </h3>
              <p className="text-body-md font-body text-secondary text-sm">
                {category.description}
              </p>
            </Link>
          ))}
        </div>
        <div className="mt-16 text-center animate-fade-in-up" style={{ animationDelay: "400ms" }}>
          <Link href="/plants" className="btn-primary px-10 inline-block">
            SHOP ALL PLANTS
          </Link>
        </div>
      </div>
    </section>
  );
}