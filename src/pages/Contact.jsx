import React from "react";
import "../styles/Contact.css";

const ContactUs = () => {
  return (
    <section className="contact-page">
      {/* HERO */}
      <div className="contact-hero">
        <h1>Get In Touch With ITVE</h1>
        <p>
          We're here to help and answer any question you might have. Whether you're a prospective student, partner, or just curious, we look forward to hearing from you.
        </p>
      </div>

      {/* MAIN SECTION */}
      <div className="contact-main">
        {/* LEFT */}
        <div className="contact-form">
          <h2>Send Us a Message</h2>
          <p>Fill out the form below, and our team will get back to you promptly.</p>
          <form>
            <label>Full Name</label>
            <input type="text" placeholder="e.g., John Doe" required />

            <label>Email Address</label>
            <input type="email" placeholder="e.g., john.doe@example.com" required />

            <label>Phone Number (Optional)</label>
            <input type="tel" placeholder="e.g., +92 300 1234567" />

            <label>Subject</label>
            <input type="text" placeholder="e.g., Inquiry about AI Course" required />

            <label>Your Message</label>
            <textarea rows="6" placeholder="Please type your detailed message here..." required></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>

        {/* RIGHT */}
        <div className="contact-info">
          <div className="general-inquiries">
            <h2>General Inquiries</h2>
            <p><strong>Phone:</strong> +92 21 111 ITVE (4883)</p>
            <p><strong>Email:</strong> info@itve.edu.pk</p>
            <p><strong>Operating Hours:</strong> Mon - Fri, 9:00 AM - 5:00 PM (PKT)</p>
          </div>

          <div className="key-contacts">
            <h2>Key Contacts</h2>

            <div className="contact-card">
              <h4>Muhammad Talha Nawaz</h4>
              <p>President</p>
              <p>president.office@itve.edu.pk</p>
              <p>+92 21 3456 7890</p>
            </div>

            <div className="contact-card">
              <h4>Mr. Sahil</h4>
              <p>Chief Administrator</p>
              <p>chief.administrator@itve.edu.pk</p>
              <p>+92 21 3456 7891</p>
            </div>

            <div className="contact-card">
              <h4>Mr. Muhammad Osama</h4>
              <p>Head of Academics</p>
              <p>academics@itve.edu.pk</p>
              <p>+92 21 3456 7892</p>
            </div>

            <div className="contact-card">
              <h4>Ms. Haashi</h4>
              <p>Chief Financial Officer</p>
              <p>cfo@itve.edu.pk</p>
              <p>+92 21 3456 7893</p>
            </div>
          </div>
        </div>
      </div>
      {/* CAMPUS LOCATIONS */}
      <div className="campus-section">
        <h2>Our Campus Locations</h2>
        <p className="campus-subtitle">
          Visit us at any of our state-of-the-art campus locations. We welcome visitors and prospective students for tours.
        </p>

        <div className="campus-grid">

          {/* NED CAMPUS */}
          <div className="campus-card">
            <img
              src="/images/ned.jpg"
              alt="ITVE NED Campus modern building exterior with students walking"
            />
            <div className="campus-info">
              <h3>ITVE-NED Main Campus</h3>
              <p>
                Our flagship campus, equipped with state-of-the-art labs and learning facilities for a wide range of technical programs.
              </p>
              <p>
                Main University Road, Adjacent to NED University, Karachi, Sindh 75270, Pakistan
              </p>
              <p><strong>Phone:</strong> +92 21 9926 1261</p>
              <p><strong>Email:</strong> nedcampus@itve.edu.pk</p>
              <button>View on Map</button>
            </div>
          </div>

          {/* DAWOOD CAMPUS */}
          <div className="campus-card">
            <img
              src="/images/dawood.webp"
              alt="ITVE Dawood Campus main entrance archway with garden"
            />
            <div className="campus-info">
              <h3>ITVE-DAWOOD City Campus</h3>
              <p>
                Located in the heart of the city, this campus specializes in design, media, and business-related vocational courses.
              </p>
              <p>
                M. A. Jinnah Road, Near Dawood University, Karachi, Sindh 74800, Pakistan
              </p>
              <p><strong>Phone:</strong> +92 21 9923 0307</p>
              <p><strong>Email:</strong> dawoodcampus@itve.edu.pk</p>
              <button>View on Map</button>
            </div>
          </div>

        </div>
      </div>

      {/* TOUR */}
      <div className="tour-section">
        <h2>Interested in a Campus Tour?</h2>
        <p>
          We'd love to show you around! Experience ITVE firsthand and see our facilities.
        </p>
        <button className="tour-btn">Schedule a Campus Tour</button>
      </div>
    </section>
  );
};

export default ContactUs;
