"use client";

import Image from "next/image";
import Link from "next/link";

const allPlants = [
  {
    name: "Monstera Albo Variegata",
    image: "https://images.pexels.com/photos/6208065/pexels-photo-6208065.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: "350 TK",
    slug: "monstera-albo-variegata",
    category: "Rare",
  },
  {
    name: "Philodendron Pink Princess",
    image: "https://images.pexels.com/photos/1084199/pexels-photo-1084199.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: "450 TK",
    slug: "philodendron-pink-princess",
    category: "Rare",
  },
  {
    name: "Anthurium Clarinervium",
    image: "https://images.pexels.com/photos/4505163/pexels-photo-4505163.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: "550 TK",
    slug: "anthurium-clarinervium",
    category: "Rare",
  },
  {
    name: "Alocasia Dragon Scale",
    image: "https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: "600 TK",
    slug: "alocasia-dragon-scale",
    category: "Rare",
  },
  {
    name: "Monstera Deliciosa",
    image: "https://images.pexels.com/photos/1084199/pexels-photo-1084199.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: "120 TK",
    slug: "monstera-deliciosa",
    category: "Indoor",
  },
  {
    name: "Snake Plant",
    image: "https://images.pexels.com/photos/4505163/pexels-photo-4505163.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: "90 TK",
    slug: "snake-plant",
    category: "Air Purifying",
  },
  {
    name: "Peace Lily",
    image: "https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: "85 TK",
    slug: "peace-lily",
    category: "Air Purifying",
  },
  {
    name: "Fiddle Leaf Fig",
    image: "https://images.pexels.com/photos/6208065/pexels-photo-6208065.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: "180 TK",
    slug: "fiddle-leaf-fig",
    category: "Indoor",
  },
  {
    name: "ZZ Plant",
    image: "https://images.pexels.com/photos/1084199/pexels-photo-1084199.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: "110 TK",
    slug: "zz-plant",
    category: "Low Maintenance",
  },
  {
    name: "Pothos Golden",
    image: "https://images.pexels.com/photos/4505163/pexels-photo-4505163.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: "65 TK",
    slug: "pothos-golden",
    category: "Low Maintenance",
  },
  {
    name: "Spider Plant",
    image: "https://images.pexels.com/photos/1005058/pexels-photo-1005058.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: "70 TK",
    slug: "spider-plant",
    category: "Air Purifying",
  },
  {
    name: "Rubber Plant",
    image: "https://images.pexels.com/photos/6208065/pexels-photo-6208065.jpeg?auto=compress&cs=tinysrgb&w=800",
    price: "150 TK",
    slug: "rubber-plant",
    category: "Indoor",
  },
];

const categories = ["All", "Rare", "Indoor", "Air Purifying", "Low Maintenance"];

export default function PlantsPage() {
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
          <h1 className="text-display-lg text-display-lg-mobile font-heading text-primary mb-4">All Plants</h1>
          <p className="text-script text-secondary">Discover our complete collection of curated botanical treasures</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12 animate-fade-in-up" role="group" aria-label="Plant categories">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-6 py-2 rounded-full text-label-md font-body font-medium transition-all duration-200 ${
                cat === "All"
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container border border-outline-variant/50 text-secondary hover:border-primary hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter">
          {allPlants.map((plant, index) => (
            <article
              key={plant.name}
              className="bg-surface-container-low rounded-2xl overflow-hidden animate-fade-in-up border border-outline-variant/50 hover:shadow-xl transition-all duration-500"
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
                <div className="flex items-center justify-between pt-2 border-t border-outline-variant/30">
                  <span className="text-headline-sm font-heading text-primary">{plant.price}</span>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-primary text-on-primary font-body font-medium text-label-sm py-2 rounded-lg hover:opacity-90 transition-opacity">
                      Add to Cart
                    </button>
                    <button className="p-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-on-primary transition-colors" aria-label="Add to wishlist">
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