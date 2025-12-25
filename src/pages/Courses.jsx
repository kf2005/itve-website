import React, { useState } from "react";
import { IconButton } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import "../styles/Courses.css";

const coursesData = [
  {
    title: "Web Development",
    description: "Build responsive websites and modern web applications.",
    image: "/images/web.png",
    students: "25K",
    rating: 5,
    learn: [
      "HTML, CSS, JavaScript",
      "React & Redux",
      "Node.js & Express",
      "MongoDB",
    ],
  },
  {
    title: "Data Analytics",
    description: "Analyze data to make data-driven decisions.",
    image: "/images/data.avif",
    students: "20K",
    rating: 4,
    learn: [
      "Excel & SQL",
      "Python for Analytics",
      "Data Visualization",
      "Machine Learning Basics",
    ],
  },
  {
    title: "UI/UX Design",
    description: "Design engaging and user-friendly interfaces.",
    image: "/images/ui-ux-design.jpeg",
    students: "18K",
    rating: 5,
    learn: [
      "Wireframing & Prototyping",
      "Figma & Adobe XD",
      "Color Theory",
      "User Research",
    ],
  },
  {
    title: "Technical Skills",
    description: "Master hands-on technical skills for industry readiness.",
    image: "/images/tool.avif",
    students: "22K",
    rating: 4,
    learn: ["Tool Handling", "Technical Troubleshooting", "Safety Skills"],
  },
];

export default function Courses() {
  const [bookmarks, setBookmarks] = useState(
    Array(coursesData.length).fill(false)
  );

  const [search, setSearch] = useState("");

  const toggleBookmark = (index) => {
    const updated = [...bookmarks];
    updated[index] = !updated[index];
    setBookmarks(updated);
  };

  const filteredCourses = coursesData.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="courses-page">
      <div className="courses-header">
        <h1>Our Courses</h1>
        <p>Find the perfect course to enhance your skills and career prospects. Each program is meticulously designed with current industry needs and future trends in mind, delivered by expert instructors.</p>

        <input
          type="text"
          className="course-search"
          placeholder="Search courses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="courses-grid">
        {filteredCourses.map((course, index) => (
          <div key={index} className="course-card">
            <div className="course-image">
              <img src={course.image} alt={course.title} />
              <div className="course-rating">
                {Array.from({ length: course.rating }).map((_, i) => (
                  <StarIcon key={i} style={{ color: "#B87D4B" }} />
                ))}
                <span>{course.students} students preferred this course</span>
              </div>
            </div>

            <h2>{course.title}</h2>
            <p>{course.description}</p>

            <div className="course-buttons">
              <div className="learn-btn">What you'll learn</div>

              <IconButton
                className="bookmark-btn"
                onClick={() => toggleBookmark(index)}
              >
                {bookmarks[index] ? (
                  <BookmarkIcon style={{ color: "#B87D4B" }} />
                ) : (
                  <BookmarkBorderIcon />
                )}
              </IconButton>
            </div>

            <div className="learn-tooltip">
              <h3>What you'll learn</h3>
              <ul>
                {course.learn.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
