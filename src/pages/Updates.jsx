import React from "react";
import "../styles/Updates.css";

const updates = [
  {
    title: "New Web Development Program Launched",
    date: "March 2025",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    text: "A hands-on program focused on real-world projects and industry tools.",
    tag: "Announcement",
  },
  {
    title: "Students Win National Hackathon",
    date: "February 2025",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
    text: "Our students secured first place among 100+ universities.",
    tag: "Achievement",
  },
  {
    title: "AI & Future Tech Seminar",
    date: "January 2025",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c",
    text: "Experts discussed AI trends, careers, and innovation.",
    tag: "Event",
  },
  {
    title: "Admissions Open – Fall 2025",
    date: "January 2025",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7",
    text: "Apply now to secure your seat in upcoming programs.",
    tag: "Announcement",
  },
];

const Updates = () => {
  return (
    <section className="updates-page">

      {/* HERO */}
      <div className="updates-hero">
        <h1>Latest News & Updates</h1>
        <p>
          Stay informed about everything happening at ITVE — achievements,
          events, and important announcements.
        </p>
      </div>

      {/* STATS */}
      <div className="updates-stats">
        <div>
          <h2>150k+</h2>
          <span>Programs</span>
        </div>
        <div>
          <h2>380k+</h2>
          <span>Events Hosted</span>
        </div>
        <div>
          <h2>900k+</h2>
          <span>Students Trained</span>
        </div>
      </div>

      {/* FEATURED */}
      <div className="featured-update">
        <img
          src="https://images.unsplash.com/photo-1531482615713-2afd69097998"
          alt="Featured"
        />
        <div className="featured-content">
          <span className="tag">Featured</span>
          <h2>ITVE Expands Industry Partnerships</h2>
          <p>
            New collaborations with tech companies to enhance student placement
            opportunities.
          </p>
          <button>Read Full Story</button>
        </div>
      </div>

    {/* GRID */}
    <div className="updates-grid">
    {updates.map((u, i) => (
        <div className="update-card" key={i}>
        <div className="card-image">
            <img src={u.image} alt={u.title} />
            <div className="card-overlay">
            <button>Read More</button>
            </div>
            <span className="card-tag">{u.tag}</span>
        </div>
        <div className="card-body">
            <h3>{u.title}</h3>
            <p>{u.text}</p>
            <small>{u.date}</small>
        </div>
        </div>
    ))}
    </div>

      {/* CTA */}
      <div className="updates-cta">
        <h2>Never Miss an Update</h2>
        <p>Subscribe to stay informed about ITVE announcements and events.</p>
        <button>Subscribe Now</button>
      </div>

    </section>
  );
};

export default Updates;
