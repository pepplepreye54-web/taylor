"use client";

import Image from "next/image";

export default function About() {
  return (
    <>
      <section>
        <h1>About Taylor</h1>

        <div className="about-grid">
          <Image
            src="/a-life-of-a-showgirl.png"
            alt="Taylor Swift performing"
            width={400}
            height={450}
            style={{
              width: "100%",
              height: "auto",
            }}
          />

          <div className="bio">
            <p>
              Taylor Alison Swift is an American singer-songwriter known for
              narrative songwriting and global success.
            </p>

            <p>
              Starting in country music at age 15, she evolved into pop,
              alternative, and folk genres.
            </p>

            <p>
              She has won numerous awards and become one of the world's
              best-selling artists.
            </p>
          </div>
        </div>
      </section>

      <style jsx>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 2rem;
          align-items: center;
        }

        .bio {
          font-size: 1rem;
          line-height: 1.6;
        }

        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}

/// ✅ ADD THIS         