"use client"; // ✅ REQUIRED FIRST LINE

import Image from "next/image";

const albums = [
  { title: "Debut", year: 2006, img: "/debut.png" },
  { title: "Fearless", year: 2008, img: "/fearless.png" },
  { title: "Speak Now", year: 2010, img: "/speak-now.png" },
  { title: "Red", year: 2012, img: "/red.png" },
  { title: "1989", year: 2014, img: "/1989.png" },
  { title: "Reputation", year: 2017, img: "/reputation.png" },
  { title: "Lover", year: 2019, img: "/lover.png" },
  { title: "Folklore", year: 2020, img: "/folklore.png" },
  { title: "Evermore", year: 2020, img: "/evermore.png" },
  { title: "Midnights", year: 2022, img: "/midnights.png" },
  { title: "TTPD", year: 2024, img: "/ttpd.png" }
];

export default function Projects() {
  return (
    <section>
      <h1>Albums & Eras</h1>
      <div className="albums-grid">
        {albums.map((album, i) => (
          <div key={i} className="card">
            <Image 
              src={album.img} 
              alt={album.title} 
              width={220} 
              height={220} 
            />
            <h3>{album.title}</h3>
            <p>{album.year}</p>
          </div>
        ))}
      </div>

      <style jsx>{`
        .albums-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 2rem;
        }
        .card {
          background: white;
          padding: 1rem;
          border-radius: 10px;
          text-align: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
          transition: transform 0.3s;
        }
        .card:hover { transform: translateY(-5px); }
        .card h3 { margin: 0.8rem 0 0.3rem; color: #d63384; }
      `}</style>
    </section>
  );
}