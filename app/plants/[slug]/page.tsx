import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

const plantData: Record<string, any> = {
  "monstera-albo-variegata": {
    name: "Monstera Albo Variegata",
    price: "350 TK",
    priceNum: 350,
    images: [
      "/assets/300.jpeg",
      "/assets/450.jpeg",
      "/assets/500.jpeg",
    ],
    description: "The Monstera Albo Variegata is a stunning rare plant featuring striking white variegation on its iconic fenestrated leaves. Each leaf is a unique work of art, with patterns ranging from delicate white speckles to bold half-moon sections. This collector's piece brings an unmistakable touch of luxury to any indoor space.",
    height: "45-60 cm",
    potSize: "17 cm",
    light: "Bright, indirect light",
    water: "Weekly - allow top 2-3cm of soil to dry",
    humidity: "High (60%+)",
    temperature: "18-27°C",
    soil: "Well-draining aroid mix",
    fertilizer: "Monthly during growing season",
    bestFor: "Statement piece, bright living rooms",
    careLevel: "Intermediate",
  },
  "philodendron-pink-princess": {
    name: "Philodendron Pink Princess",
    price: "450 TK",
    priceNum: 450,
    images: [
      "/assets/450.jpeg",
      "/assets/300.jpeg",
      "/assets/500.jpeg",
    ],
    description: "The Philodendron Pink Princess is one of the most sought-after variegated plants, featuring deep green leaves splashed with vibrant pink variegation. The pink can range from soft blush to hot magenta, making each leaf uniquely beautiful. A true crown jewel for any plant collection.",
    height: "30-45 cm",
    potSize: "15 cm",
    light: "Bright, indirect light",
    water: "When top inch of soil is dry",
    humidity: "High (60%+)",
    temperature: "18-26°C",
    soil: "Rich, well-draining mix",
    fertilizer: "Bi-weekly during growing season",
    bestFor: "Terrariums, plant shelves",
    careLevel: "Intermediate",
  },
  "anthurium-clarinervium": {
    name: "Anthurium Clarinervium",
    price: "550 TK",
    priceNum: 550,
    images: [
      "/assets/500.jpeg",
      "/assets/300.jpeg",
      "/assets/450.jpeg",
    ],
    description: "The Anthurium Clarinervium captivates with its thick, velvety heart-shaped leaves adorned with prominent white veins. Native to the tropical forests of Mexico, this terrestrial anthurium is a statement piece that thrives when mounted on wooden planks or displayed in shallow pots.",
    height: "25-35 cm",
    potSize: "14 cm",
    light: "Medium to bright, indirect light",
    water: "Keep soil consistently moist",
    humidity: "High (70%+)",
    temperature: "20-28°C",
    soil: "Orchid mix with perlite",
    fertilizer: "Monthly during growing season",
    bestFor: "Wooden plank mount, terrariums",
    careLevel: "Advanced",
  },
  "alocasia-dragon-scale": {
    name: "Alocasia Dragon Scale",
    price: "600 TK",
    priceNum: 600,
    images: [
      "/assets/650.jpeg",
      "/assets/300.jpeg",
      "/assets/450.jpeg",
    ],
    description: "The Alocasia Dragon Scale features incredibly textured leaves that resemble dragon armor - thick, leathery, and deeply veined with a silvery-green sheen. This Borneo native is a true conversation starter and thrives in high humidity environments.",
    height: "35-50 cm",
    potSize: "16 cm",
    light: "Bright, indirect light",
    water: "Keep evenly moist, not soggy",
    humidity: "High (70%+)",
    temperature: "20-27°C",
    soil: "Chunky aroid mix with sphagnum",
    fertilizer: "Bi-weekly during growing season",
    bestFor: "Minimal decor, humid bathrooms",
    careLevel: "Advanced",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const plant = plantData[slug];
  
  if (!plant) {
    return { title: "Plant Not Found" };
  }
  
  return {
    title: `${plant.name} | The Botanical Epistle`,
    description: plant.description,
    openGraph: {
      title: plant.name,
      description: plant.description,
      images: plant.images[0],
    },
  };
}

export default async function PlantDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const plant = plantData[slug];
  
  if (!plant) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="px-margin-desktop py-4 bg-surface/50 backdrop-blur-sm border-b border-outline-variant/30" aria-label="Breadcrumb">
        <ol className="max-w-container-max mx-auto flex items-center gap-2 text-sm">
          <li>
            <Link href="/" className="text-secondary hover:text-primary transition-colors">Home</Link>
          </li>
          <li className="text-secondary">/</li>
          <li>
            <Link href="/plants" className="text-secondary hover:text-primary transition-colors">Plants</Link>
          </li>
          <li className="text-secondary">/</li>
          <li className="text-primary font-medium">{plant.name}</li>
        </ol>
      </nav>

      <main className="max-w-container-max mx-auto px-margin-desktop py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-surface-container relative">
              <Image
                src={plant.images[0]}
                alt={plant.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {plant.images.slice(1).map((img: string, idx: number) => (
                <div key={idx} className="aspect-square rounded-xl overflow-hidden bg-surface-container cursor-pointer hover:opacity-80 transition-opacity relative">
                  <Image
                    src={img}
                    alt={`${plant.name} - view ${idx + 2}`}
                    fill
                    className="object-cover"
                    sizes="33vw"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <span className="text-label-sm font-body font-semibold uppercase tracking-widest text-secondary">the collector's edit</span>
              <h1 className="text-headline-md font-heading text-primary mt-2">{plant.name}</h1>
              <p className="text-headline-sm font-heading text-primary mt-2">{plant.price}</p>
            </div>

            <div className="prose max-w-none text-secondary">
              <p className="text-body-lg mb-6">{plant.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 bg-surface-container-low rounded-xl p-6 border border-outline-variant/30">
              <div>
                <span className="text-label-sm font-semibold text-secondary">Height</span>
                <p className="text-body-md text-primary font-medium">{plant.height}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Pot Size</span>
                <p className="text-body-md text-primary font-medium">{plant.potSize}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Light</span>
                <p className="text-body-md text-primary font-medium">{plant.light}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Water</span>
                <p className="text-body-md text-primary font-medium">{plant.water}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Humidity</span>
                <p className="text-body-md text-primary font-medium">{plant.humidity}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Temperature</span>
                <p className="text-body-md text-primary font-medium">{plant.temperature}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Soil</span>
                <p className="text-body-md text-primary font-medium">{plant.soil}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Fertilizer</span>
                <p className="text-body-md text-primary font-medium">{plant.fertilizer}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Best For</span>
                <p className="text-body-md text-primary font-medium">{plant.bestFor}</p>
              </div>
              <div>
                <span className="text-label-sm font-semibold text-secondary">Care Level</span>
                <p className="text-body-md text-primary font-medium">{plant.careLevel}</p>
              </div>
            </div>

            <div className="flex gap-4 pt-4 border-t border-outline-variant/30">
              <button className="flex-1 bg-primary text-on-primary font-body font-medium text-label-md py-4 rounded-lg hover:opacity-90 transition-opacity">
                Add to Cart
              </button>
              <button className="flex-1 bg-white border-2 border-primary text-primary font-body font-medium text-label-md py-4 rounded-lg hover:bg-primary hover:text-on-primary transition-colors">
                Order Now
              </button>
            </div>

            <div className="flex items-center gap-4">
              <button className="p-3 border border-outline-variant/50 rounded-lg hover:bg-surface-container transition-colors" aria-label="Add to wishlist">
                <span className="material-symbols-outlined text-xl text-secondary">favorite</span>
              </button>
              <button className="p-3 border border-outline-variant/50 rounded-lg hover:bg-surface-container transition-colors" aria-label="Share">
                <span className="material-symbols-outlined text-xl text-secondary">share</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <h2 className="text-headline-md font-heading text-primary mb-8">More Images</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plant.images.map((img: string, idx: number) => (
              <div key={idx} className="aspect-[4/5] rounded-2xl overflow-hidden relative">
                <Image
                  src={img}
                  alt={`${plant.name} - gallery ${idx + 1}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}