import Image from "next/image";

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Taylor Swift</h1>
        <p>Musician · Songwriter · Record-Breaking Artist · Global Icon</p>
        <p>
          From country roots to pop mastery — she writes every word, owns every
          era, and inspires millions worldwide.
        </p>
      </div>

      <div className="hero-img">
        <Image
          src="/debut.png"
          alt="Taylor Swift"
          width={500}
          height={600}
          priority
          style={{ width: "100%", height: "auto" }}
        />
      </div>
    </section>
  );
}

// ✅ ADD THIS
export const metadata = {
  title: "Taylor Swift Portfolio | Home",
  description: "A portfolio showcasing Taylor Swift's life, music, and impact.",
};

// ✅ ADD THIS
