import React, { useState } from "react";
import CountUp from "react-countup";
import "../styles/Achievements.css";

// MUI Icons
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import WorkOutlineOutlinedIcon from '@mui/icons-material/WorkOutlineOutlined';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import EmojiEventsOutlinedIcon from '@mui/icons-material/EmojiEventsOutlined';
import PeopleOutlineOutlinedIcon from '@mui/icons-material/PeopleOutlineOutlined';

const tabs = ["Key Stats", "Scholarships", "Partnerships"];

// Card data for each tab
const cardsData = {
  "Key Stats": [
    {
      title: "Total Students Trained",
      number: 904854,
      description: "Empowered through various programs",
      icon: <SchoolOutlinedIcon fontSize="large" />,
    },
    {
      title: "Job Placement Rate",
      number: 85,
      suffix: "%",
      description: "Within 6 months of graduation",
      icon: <WorkOutlineOutlinedIcon fontSize="large" />,
    },
    {
      title: "Industry Certifications",
      number: 50000,
      suffix: "+",
      description: "Awarded to our skilled graduates",
      icon: <VerifiedOutlinedIcon fontSize="large" />,
    },
  ],
  "Scholarships": [
    {
      title: "Merit-Based Scholarships",
      number: 4350,
      description: "Awarded to top-performing students",
      icon: <EmojiEventsOutlinedIcon fontSize="large" />,
    },
    {
      title: "Need-Based Scholarships",
      number: 5000,
      description: "Helping students from all backgrounds",
      icon: <PeopleOutlineOutlinedIcon fontSize="large" />,
    },
  ],
  "Partnerships": [
    {
      title: "Industry Partners",
      number: 1290,
      description: "Top tech companies collaborating with us",
      icon: <WorkOutlineOutlinedIcon fontSize="large" />,
    },
    {
      title: "Academic Collaborations",
      number: 3450,
      description: "Partnered universities and institutes",
      icon: <SchoolOutlinedIcon fontSize="large" />,
    },
  ],
};

const Achievements = () => {
  const [activeTab, setActiveTab] = useState("Key Stats");

  return (
    <section className="achievements-page">
      {/* Hero */}
      <div className="achievements-hero">
        <h1>Our Milestones & Impact</h1>
        <p>
          Celebrating our successes in education, community engagement, and
          industry collaboration.
        </p>
      </div>

      {/* Tabs */}
      <div className="achievements-tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="achievements-stats">
        {cardsData[activeTab].map((stat, i) => (
          <div className="stat-card" key={i}>
            <div className="stat-icon">{stat.icon}</div>
            <h2 className="stat-number">
              <CountUp
                start={0}
                end={stat.number}
                duration={2}
                separator=","
                suffix={stat.suffix || ""}
              />
            </h2>
            <h3 className="stat-title">{stat.title}</h3>
            <p className="stat-desc">{stat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Achievements;
