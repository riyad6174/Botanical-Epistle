"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { plants, categories } from "../data/plants";
import { useCart } from "../components/CartContext";

export default function PlantsPage() {
  return (
    <Suspense fallback={null}>
      <PlantsPageContent />
    </Suspense>
  );
}

function PlantsPageContent() {
  const searchParams = useSearchParams();
  const requestedCategory = searchParams.get("category");
  const [activeCategory, setActiveCategory] = useState(() =>
    requestedCategory && categories.includes(requestedCategory) ? requestedCategory : "All"
  );
  const { addToCart } = useCart();

  const filteredPlants =
    activeCategory === "All"
      ? plants
      : plants.filter((plant) => plant.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <nav className="px-margin-desktop py-4 bg-surface/50 backdrop-blur-sm border-b border-outline-variant/30" aria-label="Breadcrumb">
        <ol className="max-w-container-max mx-auto flex items-center gap-2 text-sm">
          <li>
            <Link href="/" className="text-secondary hover:text-primary transition-colors">Home</Link>
          </li>
          <li className="text-secondary">/</li>
          <li className="text-primary font-medium">All Plants</li>
        </ol>
      </nav>

      <main className="max-w-container-max mx-auto px-margin-desktop py-16">
        <div className="text-center mb-16 animate-fade-in-up">
          <h1 className="text-display-lg font-heading text-primary mb-4">All Plants</h1>
          <p className="text-script text-secondary">Discover our complete collection of curated botanical treasures</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in-up" role="group" aria-label="Plant categories">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full text-label-md font-body font-medium transition-all duration-200 ${
                cat === activeCategory
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container border border-outline-variant/50 text-secondary hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-gutter">
          {filteredPlants.map((plant, index) => (
            <article
              key={plant.slug}
              className="group bg-surface-container-low rounded-2xl overflow-hidden animate-fade-in-up border border-outline-variant/50 hover:shadow-xl transition-all duration-500"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <Link href={`/plants/${plant.slug}`} className="block">
                <div className="aspect-[4/5] relative overflow-hidden">
                  <Image
                    src={plant.image}
                    alt={plant.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                </div>
              </Link>
              <div className="p-5 space-y-3">
                <Link href={`/plants/${plant.slug}`} className="block">
                  <h3 className="text-headline-sm font-heading text-primary hover:text-primary-container transition-colors line-clamp-1">
                    {plant.name}
                  </h3>
                </Link>
                <span className="text-label-sm font-body uppercase tracking-widest text-secondary">{plant.category}</span>
                <div className="pt-2 border-t border-outline-variant/30 space-y-3">
                  <span className="text-headline-sm font-heading text-primary block">{plant.priceText}</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        addToCart({
                          id: plant.id,
                          name: plant.name,
                          price: plant.price,
                          priceText: plant.priceText,
                          image: plant.image,
                          slug: plant.slug,
                        })
                      }
                      className="flex-1 bg-primary text-on-primary font-body font-medium text-label-sm px-4 py-2 rounded-lg whitespace-nowrap hover:opacity-90 transition-opacity"
                    >
                      Add to Cart
                    </button>
                    <button className="shrink-0 p-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-on-primary transition-colors" aria-label="Add to wishlist">
                      <span className="material-symbols-outlined text-base">favorite</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
