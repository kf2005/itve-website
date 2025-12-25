import React from "react";
import "../styles/AboutUs.css";

// MUI Icons
import EmojiObjectsOutlinedIcon from "@mui/icons-material/EmojiObjectsOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined";

// TEAM ICONS
import WorkOutlineIcon from "@mui/icons-material/WorkOutline";
import PsychologyOutlinedIcon from "@mui/icons-material/PsychologyOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import MilitaryTechOutlinedIcon from "@mui/icons-material/MilitaryTechOutlined";
import Diversity3OutlinedIcon from "@mui/icons-material/Diversity3Outlined";
import AutoGraphOutlinedIcon from "@mui/icons-material/AutoGraphOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import InsightsOutlinedIcon from "@mui/icons-material/InsightsOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import { Card, CardContent } from "@mui/material";


const AboutUs = () => {
  return (
    <section className="about-page">

      {/* HERO */}
      <div className="about-hero">
        <h1>About ITVE</h1>
        <p>
          Empowering learners through quality education, innovation, and
          industry collaboration.
        </p>
      </div>

      {/* FOUNDER */}
      <div className="founder-section">
        <img
          src="https://images.unsplash.com/photo-1603415526960-f7e0328c63b1"
          alt="Founder"
        />
        <div className="founder-content">
          <h2>Founder’s Message</h2>
          <p>
            At ITVE, our mission has always been to bridge the gap between
            education and industry. We believe in empowering individuals with
            practical skills, confidence, and opportunities to thrive in a
            rapidly evolving world.
          </p>
          <span>— Founder & CEO, ITVE</span>
        </div>
      </div>

      {/* CORE VALUES */}
        <div className="values-section">
        <h2>Our Core Values</h2>

        <div className="values-grid">
            <div className="value-card">
            <EmojiObjectsOutlinedIcon />
            <h3>Innovation</h3>
            <p>Encouraging creativity and modern learning approaches.</p>
            </div>

            <div className="value-card">
            <SchoolOutlinedIcon />
            <h3>Excellence</h3>
            <p>Delivering high-quality education and training.</p>
            </div>

            <div className="value-card">
            <HandshakeOutlinedIcon />
            <h3>Integrity</h3>
            <p>Building trust through transparency and ethics.</p>
            </div>

            <div className="value-card">
            <GroupsOutlinedIcon />
            <h3>Community</h3>
            <p>Growing together through collaboration and support.</p>
            </div>

            {/* NEW VALUES */}
            <div className="value-card">
            <Diversity3OutlinedIcon />
            <h3>Inclusivity</h3>
            <p>Creating equal learning opportunities for everyone.</p>
            </div>

            <div className="value-card">
            <AutoGraphOutlinedIcon />
            <h3>Growth Mindset</h3>
            <p>Encouraging continuous improvement and lifelong learning.</p>
            </div>

            <div className="value-card">
            <VerifiedOutlinedIcon />
            <h3>Quality Assurance</h3>
            <p>Maintaining high standards across all programs.</p>
            </div>

            <div className="value-card">
            <PsychologyOutlinedIcon />
            <h3>Learner Focus</h3>
            <p>Designing education around real learner needs.</p>
            </div>
            <div className="value-card">
            <InsightsOutlinedIcon />
            <h3>Industry Relevance</h3>
            <p>
                Aligning education with real-world industry needs and trends.
            </p>
            </div>

            <div className="value-card">
            <WorkspacePremiumOutlinedIcon />
            <h3>Professional Excellence</h3>
            <p>
                Preparing learners with skills, discipline, and confidence for careers.
            </p>
            </div>

        </div>
        </div>

      {/* HISTORY */}
        <div className="history-section">
        <h2>Our History</h2>
        <p className="history-sub">
            A brief look at our journey, milestones, and evolution as a leading vocational institute.
        </p>

        <div className="history-main">
            <Card className="history-card">
            <CardContent>
                <h3>A Legacy of Empowerment & Skill Development</h3>
                <p>
                ITVE has been at the forefront of vocational education in Pakistan, transforming lives through practical skills development and strategic partnerships.
                </p>
            </CardContent>
            </Card>

            <Card className="history-card">
            <CardContent>
                <h3>Key Milestones</h3>
                <ul className="history-list">
                <li>
                    <TimelineOutlinedIcon />
                    <span>
                    <strong>2013:</strong> Launched first initiative with BBSYDP, training 1,000+ underprivileged students, especially females.
                    </span>
                </li>
                <li>
                    <TimelineOutlinedIcon />
                    <span>
                    <strong>2015-2023:</strong> Expanded programs to emerging technologies, reaching thousands across Karachi and building a strong reputation.
                    </span>
                </li>
                <li>
                    <TimelineOutlinedIcon />
                    <span>
                    <strong>2024:</strong> New leadership launched collaborations with universities to improve technical and vocational literacy.
                    </span>
                </li>
                </ul>
            </CardContent>
            </Card>

            <Card className="history-card">
            <CardContent>
                <h3>Future Vision</h3>
                <ul className="history-list">
                <li>
                    <TimelineOutlinedIcon />
                    <span>Expand to all major urban cities using university partnerships.</span>
                </li>
                <li>
                    <TimelineOutlinedIcon />
                    <span>Build new vocational training infrastructure in rural Pakistan.</span>
                </li>
                <li>
                    <TimelineOutlinedIcon />
                    <span>Revolutionize Pakistan's technical education landscape inspired by successful global models.</span>
                </li>
                </ul>
            </CardContent>
            </Card>
        </div>
        </div>


      {/* TEAM */}
      <div className="team-section">
        <h2>Meet Our Team</h2>
        <p className="team-sub">
          Passionate educators, industry experts, and leaders driving ITVE forward.
        </p>

        <div className="team-grid">
          <div className="team-card">
            <div className="team-img">
              <img src="https://i.pinimg.com/1200x/40/76/1e/40761edf1bd1965cbef7c3e49c63e823.jpg" alt="" />
            </div>
            <div className="team-info">
              <h3>Ali Khan</h3>
              <span><WorkOutlineIcon /> Program Director</span>
              <p>Oversees curriculum design and industry alignment.</p>
            </div>
          </div>

          <div className="team-card">
            <div className="team-img">
              <img src="https://i.pinimg.com/736x/e8/8b/79/e88b79a54e849e42a72141cb0b6df66f.jpg" alt="" />
            </div>
            <div className="team-info">
              <h3>Sara Ahmed</h3>
              <span><PsychologyOutlinedIcon /> Lead Instructor</span>
              <p>Specialist in learner-centered teaching methods.</p>
            </div>
          </div>

          <div className="team-card">
            <div className="team-img">
              <img src="https://i.pinimg.com/1200x/d2/90/8a/d2908ae672bfcb54d5cdb89ac022260c.jpg" alt="" />
            </div>
            <div className="team-info">
              <h3>Usman Raza</h3>
              <span><PublicOutlinedIcon /> Industry Advisor</span>
              <p>Connects students with real-world opportunities.</p>
            </div>
          </div>

          <div className="team-card">
            <div className="team-img">
              <img src="https://i.pinimg.com/736x/15/42/ca/1542ca07d8e21d4a3ae06bb020786297.jpg" alt="" />
            </div>
            <div className="team-info">
              <h3>Ayesha Noor</h3>
              <span><MilitaryTechOutlinedIcon /> Quality Lead</span>
              <p>Ensures high standards across all programs.</p>
            </div>
          </div>
        </div>
      </div>

      {/* FUTURE */}
        <Card className="future-card">
        <CardContent>
            <h2 className="section-title">Our Future Goals</h2>

            <p className="future-sub">
            Charting the course for ITVE&apos;s continued growth, innovation, and
            impact in the field of technical education.
            </p>

            <ul className="future-list">
            <li>
                <FlagOutlinedIcon />
                <span>
                Train 200,000+ students in AI and emerging technologies by 2028,
                equipping them for future job markets.
                </span>
            </li>

            <li>
                <FlagOutlinedIcon />
                <span>
                Establish 5 new state-of-the-art vocational training centers in
                underserved regions nationwide.
                </span>
            </li>

            <li>
                <FlagOutlinedIcon />
                <span>
                Achieve a 90%+ job placement rate for graduates through enhanced
                industry partnerships and career services.
                </span>
            </li>

            <li>
                <FlagOutlinedIcon />
                <span>
                Launch a comprehensive global online learning platform, making ITVE
                education accessible worldwide.
                </span>
            </li>

            <li>
                <FlagOutlinedIcon />
                <span>
                Become a leading research hub for vocational technology and
                pedagogical innovation.
                </span>
            </li>
            </ul>
        </CardContent>
        </Card>


    </section>
  );
};

export default AboutUs;
