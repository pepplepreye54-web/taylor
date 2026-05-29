"use client"; // ✅ REQUIRED FIRST LINE

export default function Contact() {
  return (
    <section className="contact-box">
      <h1>Get in Touch</h1>
      <p>Follow Taylor Swift on her official platforms:</p>

      <ul className="links">
        <li><strong>Website:</strong> <a href="https://www.taylorswift.com" target="_blank">taylorswift.com</a></li>
        <li><strong>Instagram:</strong> @taylorswift</li>
        <li><strong>Twitter/X:</strong> @taylorswift13</li>
        <li><strong>YouTube:</strong> TaylorSwiftVEVO</li>
        <li><strong>Spotify:</strong> Taylor Swift</li>
      </ul>

      <p className="note"><em>Built for educational purposes | GoMyCode Training</em></p>

      <style jsx>{`
        .contact-box {
          max-width: 600px;
          margin: 2rem auto;
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.07);
        }
        .links {
          list-style: none;
          margin: 2rem 0;
        }
        .links li {
          padding: 0.7rem 0;
          border-bottom: 1px solid #f1d6e8;
        }
        .links a { color: #d63384; text-decoration: none; font-weight: 500; }
        .links li strong { color: #333; }
        .links li:last-child { border-bottom: none; }
        .note { margin-top: 2rem; font-style: italic; color: #777; }
      `}</style>
    </section>
  );
}