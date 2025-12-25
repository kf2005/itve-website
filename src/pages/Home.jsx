import React, { useEffect } from "react";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import SchoolIcon from "@mui/icons-material/School";
import VisibilityIcon from "@mui/icons-material/Visibility";
import GroupsIcon from "@mui/icons-material/Groups";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import PersonIcon from "@mui/icons-material/Person";
import "../styles/Home.css";

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold: 0.2 }
    );

    document.querySelectorAll("[data-animate]").forEach(el => observer.observe(el));
  }, []);

  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-left" data-animate="left">
          <h1>Kick Start Or Advance Your Career With Industry-Ready Skills</h1>
          <p>
            Join ITVE and get practical learning, certified trainers, and career
            support to achieve your professional goals.
          </p>
          <div className="hero-buttons">
            <Link to="/courses">
              <Button variant="contained" className="hero-btn-courses">
                Explore Courses
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outlined" className="hero-btn-contact">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
        <div className="hero-right" data-animate="right">
          <img src="/images/hero.jpeg" alt="Career Growth" />
        </div>
      </section>

      {/* Core Purpose */}
      <section className="cards-section">
        <div className="cards-container">
          <div className="card" data-animate="left">
            <LightbulbIcon className="card-icon"/>
            <h3>Our Core Purpose</h3>
            <p>Guiding principles that shape our educational approach and community impact.</p>
          </div>
          <div className="card" data-animate="right">
            <SchoolIcon className="card-icon"/>
            <h3>Our Mission</h3>
            <p>High-quality technical education empowering individuals with practical skills for sustainable careers.</p>
          </div>
          <div className="card" data-animate="left">
            <VisibilityIcon className="card-icon"/>
            <h3>Our Vision</h3>
            <p>Leading institution recognized for innovation, excellence, and societal impact.</p>
          </div>
        </div>
      </section>

      {/* ITVE By the Numbers */}
      <section className="stats-section">
        <div className="stat" data-animate="right">
          <GroupsIcon className="stat-icon"/>
          <h2>900K+</h2>
          <p>Students Enrolled</p>
        </div>
        <div className="stat" data-animate="left">
          <MenuBookIcon className="stat-icon"/>
          <h2>150+</h2>
          <p>Courses Offered</p>
        </div>
        <div className="stat" data-animate="right">
          <EmojiEventsIcon className="stat-icon"/>
          <h2>500+</h2>
          <p>Expert Instructors</p>
        </div>
        <div className="stat" data-animate="left">
          <PersonIcon className="stat-icon"/>
          <h2>100+</h2>
          <p>Partners & Collaborations</p>
        </div>
      </section>

      {/* Call-to-Action */}
      <section className="cta-section" data-animate="left">
        <h2>Ready to Start Your Journey?</h2>
        <p>Join thousands of successful graduates. Your new career is just a click away.</p>
        <Link to="/courses">
          <Button variant="contained" className="cta-btn">
            Explore All Courses
          </Button>
        </Link>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section" data-animate="right">
        <h2>What Our Partners Say</h2>
        <div className="testimonial-card">
          <img src="https://smapse.com/storage/2018/12/999183-karachiuniversitykuexpressmohammadnoman-1448571790.jpg" alt="Karachi University" />
          <p>"Partnering with ITVE has been instrumental in providing our students with valuable vocational skills. Their commitment to quality education is commendable."</p>
          <h4>Vice Chancellor, Karachi University</h4>
        </div>
      </section>
    </main>
  );
}
