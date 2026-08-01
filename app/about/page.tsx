import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-container-max mx-auto px-margin-desktop py-24">
        <div className="text-center mb-20 animate-fade-in-up">
          <h1 className="text-display-lg text-display-lg-mobile font-heading text-primary mb-6">About The Botanical Epistle</h1>
          <p className="text-script text-secondary max-w-2xl mx-auto">
            We don't just sell plants. We share their stories and help nature deliver its message.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          <div className="animate-fade-in-up">
            <h2 className="text-headline-md font-heading text-primary mb-6">Our Philosophy</h2>
            <div className="space-y-6 text-secondary">
              <p className="text-body-lg">Every plant is a letter from nature — a living message carrying beauty, meaning, and memories. We believe that bringing a plant into your home isn't just about decoration; it's about inviting a piece of the natural world to become part of your daily life.</p>
              <p className="text-body-lg">Our journey began with a simple realization: plants connect us to something deeper. They teach patience, resilience, and the quiet joy of nurturing life. Each specimen in our collection is chosen not just for its beauty, but for its story — the symbolism it carries, the care it teaches, the transformation it inspires.</p>
            </div>
          </div>
          <div className="relative animate-fade-in-up" style={{ animationDelay: "100ms" }}>
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <Image
                src="https://images.pexels.com/photos/1084199/pexels-photo-1084199.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Our greenhouse"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 md:-bottom-10 md:-right-10 bg-white/95 backdrop-blur-sm rounded-2xl p-6 max-w-xs border border-outline-variant/30 shadow-xl">
              <h3 className="text-headline-sm font-heading text-primary mb-2">10,000+</h3>
              <p className="text-body-md text-secondary">Plants Delivered</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-24">
          {[
            {
              icon: "eco",
              title: "Sustainably Sourced",
              desc: "Every plant comes from ethical growers who prioritize environmental stewardship and biodiversity.",
            },
            {
              icon: "verified",
              title: "Quality Guaranteed",
              desc: "Each plant is hand-inspected for health, vitality, and beauty before it leaves our care.",
            },
            {
              icon: "support_agent",
              title: "Lifetime Support",
              desc: "We're here for your plant's entire journey — from unboxing to thriving maturity.",
            },
          ].map((item, idx) => (
            <div key={item.title} className="bg-surface-container-low rounded-2xl p-8 border border-outline-variant/30 animate-fade-in-up text-center" style={{ animationDelay: `${idx * 100}ms` }}>
              <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-primary/10 rounded-xl text-primary">
                <span className="material-symbols-outlined text-3xl">{item.icon}</span>
              </div>
              <h3 className="text-headline-sm font-heading text-primary mb-3">{item.title}</h3>
              <p className="text-body-md text-secondary">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-surface-container-low rounded-2xl p-8 md:p-16 text-center animate-fade-in-up">
          <h2 className="text-headline-md font-heading text-primary mb-6">Ready to Start Your Plant Journey?</h2>
          <p className="text-script text-secondary mb-8 max-w-xl mx-auto">Discover plants that bring beauty, meaning, and memories into your life.</p>
          <a href="/plants" className="btn-primary px-10 inline-block">EXPLORE OUR COLLECTION</a>
        </div>

        <div className="mt-20 pt-16 border-t border-outline-variant/30 animate-fade-in-up">
          <h2 className="text-headline-md font-heading text-primary text-center mb-12">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
            {[
              { name: "Aisha Rahman", role: "Founder & Chief Botanist", desc: "15 years in rare plant cultivation" },
              { name: "Karim Hassan", role: "Head of Operations", desc: "Ensuring every plant arrives perfectly" },
              { name: "Mei Lin", role: "Plant Care Specialist", desc: "Your go-to for care guidance" },
              { name: "David Chen", role: "Community & Stories", desc: "Sharing the language of plants" },
            ].map((member, idx) => (
              <div key={member.name} className="text-center" style={{ animationDelay: `${idx * 100}ms` }}>
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-surface-container overflow-hidden border-4 border-primary/10">
                  <div className="w-full h-full flex items-center justify-center text-primary text-4xl font-heading">
                    {member.name.split(" ").map(n => n[0]).join("")}
                  </div>
                </div>
                <h3 className="text-headline-sm font-heading text-primary mb-1">{member.name}</h3>
                <p className="text-label-md font-body font-medium text-secondary mb-1">{member.role}</p>
                <p className="text-body-sm text-secondary/70">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}