"use client";

import { Phone, Mail, Globe, MapPin } from "lucide-react";

const instagramUrl =
  "https://www.instagram.com/dassetatelier?igsh=Z3RoZ2Y4Zmhzcjh3";

export default function Home() {
  const services = [
    {
      title: "Architectural Design",
      text: "From concept to detailed planning, we create designs that are innovative, practical, and aligned with your lifestyle, site, and context.",
    },
    {
      title: "Interior Design",
      text: "Designing elegant and functional interiors that reflect your personality while balancing aesthetics, comfort, and usability.",
    },
    {
      title: "Commercial Design",
      text: "We craft impactful commercial spaces that enhance brand identity, improve functionality, and create engaging user experiences.",
    },
    {
      title: "Landscape Design",
      text: "Creating harmonious outdoor environments that complement architecture by blending nature, design, and usability.",
    },
    {
      title: "Space Planning",
      text: "Optimizing layouts to ensure efficient use of space, smooth circulation, and maximum functionality.",
    },
    {
      title: "Turnkey Solutions",
      text: "End-to-end project execution with complete coordination, ensuring quality, timelines, and a hassle-free experience.",
    },
    {
      title: "3D Visualization & Concept Design",
      text: "Helping you visualize your project through detailed concepts and realistic 3D views for confident decision-making.",
    },
    {
      title: "Renovation & Remodeling",
      text: "Reimagining existing spaces with fresh design approaches, improved functionality, and modern aesthetics.",
    },
  ];

  return (
    <main>
      <div className="leftSocialFixed">
        <a href="https://wa.me/917972427810" target="_blank">
          WhatsApp
        </a>
        <a href={instagramUrl} target="_blank">
          Instagram
        </a>
      </div>

      <nav className="navbar">
        <a className="brand" href="#">
          <img src="/images/logo.png" alt="D' Asset Atelier Logo" />
          <div>
            <h1>D' Asset Atelier</h1>
            <p>Architecture & Interior Design Studio</p>
          </div>
        </a>

        <div className="navlinks">
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a className="navbtn" href="#contact">
          Get Consultation
        </a>
      </nav>

      <section className="hero">
        <div className="heroOverlay">
          <p className="eyebrow">D' ASSET ATELIER</p>
          <h2>
            Transforming Desire into Tangible Art<span>.</span>
          </h2>
          <p className="heroText">
            To transform the abstract desires of our clients into meaningful,
            enduring spaces that enhance every aspect of the human experience
            through precision, care, and innovative design.
          </p>

          <div className="heroButtons">
            <a href="#projects">View Projects</a>
            <a href="#contact" className="outline">
              Get Consultation
            </a>
          </div>
        </div>
      </section>

      <section className="storyGrid" id="projects">
        <img src="/images/project1.jpg" alt="Warm interior project" />

        <div className="story light">
          <p className="miniLabel">01 / Living Room</p>
          <h3>Wrapped in Warm Hues</h3>
          <p>
            A cozy modern living room corner featuring warm ambient lighting,
            elegant materials, and a refined design language.
          </p>
        </div>

        <img src="/images/project2.jpg" alt="Compact interior project" />

        <div className="story red">
          <p className="miniLabel">02 / Compact Living</p>
          <h3>Small Space Big Style</h3>
          <p>
            Luxury in compact living is about precision, smart planning, curated
            materials, and comfort that turns small into spectacular.
          </p>
        </div>

        <img src="/images/project3.jpg" alt="Heritage modern project" />

        <div className="story light">
          <p className="miniLabel">03 / Heritage Modern</p>
          <h3>Design That Honors the Past</h3>
          <p>
            Blending timeless charm with modern functionality, creating spaces
            that feel personal, layered, and enduring.
          </p>
        </div>
      </section>

      <section className="aboutBlock" id="about">
        <div className="aboutImageWrap">
          <img src="/images/about.jpeg" alt="Architect Sana Ansari" />
        </div>

        <div className="aboutText">
          <p className="sectionLabel">ABOUT THE FOUNDER</p>
          <h2>Sana Ansari</h2>
          <h4>Architect & Interior Designer</h4>

          <p>
            Hello! I’m Architect Sana Ansari, founder of D' Asset Atelier. With
            7+ years of experience, we design innovative, sustainable and
            functional spaces.
          </p>

          <p>
            Passionate about turning ideas into reality with creativity,
            precision and attention to detail.
          </p>

          <p className="location">Pune | Mahabaleshwar</p>
        </div>

        <div className="aboutText philosophyText">
          <p className="sectionLabel">OUR PHILOSOPHY</p>
          <h2>The “Desire Asset” Philosophy</h2>

          <p>
            The name D' Asset Atelier is an abbreviation of “Desire Asset
            Studio.” This represents our fundamental belief that a space is the
            physical manifestation of a client’s deepest aspirations.
          </p>

          <p>
            We view every project as a “Desire Asset” — an investment in one's
            quality of life, identity, and future.
          </p>
        </div>
      </section>

      <section className="servicesSection" id="services">
        <div className="sectionHead">
          <p className="sectionLabel">OUR SERVICES</p>
          <h2>Thoughtfully tailored design solutions</h2>
          <p>
            At D' Asset Atelier, we offer comprehensive architectural and
            interior design solutions, thoughtfully tailored to transform your
            vision into functional and refined spaces.
          </p>
        </div>

        <div className="premiumServices">
          {services.map((service, index) => (
            <div className="serviceCard" key={service.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="whyChoose">
        <p className="sectionLabel">WHY CHOOSE US</p>
        <h2>Why Choose D' Asset Atelier</h2>
        <p>
          Because we design with you, not just for you. From understanding your
          vision to delivering a refined, functional, and timeless space, we
          ensure a seamless and personalized design journey backed by creativity,
          precision, and attention to detail.
        </p>
      </section>

      <section className="gallery">
        <p className="sectionLabel">FEATURED PROJECTS</p>
        <div className="galleryGrid">
          <img src="/images/project1.jpg" alt="Featured project 1" />
          <img src="/images/project2.jpg" alt="Featured project 2" />
          <img src="/images/project3.jpg" alt="Featured project 3" />
          <img src="/images/project4.jpg" alt="Featured project 4" />
          <img src="/images/project5.jpg" alt="Featured project 5" />
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="contactIntro">
          <p>LET’S CREATE SOMETHING BEAUTIFUL TOGETHER</p>
          <h2>Get In Touch</h2>
          <span></span>
          <p>
            Have a project in mind? Fill out the form and we’ll get back to you
            within 24 hours.
          </p>
        </div>

        <form className="form">
          <input placeholder="Your Name" />
          <input placeholder="Phone Number" />
          <input placeholder="Email Address" />
          <input placeholder="Project Type" />
          <input placeholder="Budget Range" />
          <textarea placeholder="Message"></textarea>
          <button type="submit">Request Consultation</button>
        </form>

        <div className="contactInfo">
          <h3>CONTACT INFORMATION</h3>

          <div className="contactItem">
            <Phone />
            <a href="tel:+917972427810">+91 7972427810</a>
          </div>

          <div className="contactItem">
            <Mail />
            <a href="mailto:official@dassetatelier.com">
              official@dassetatelier.com
            </a>
          </div>

          <div className="contactItem">
            <Globe />
            <a href="https://www.dassetatelier.com" target="_blank">
              dassetatelier.com
            </a>
          </div>

          <div className="contactItem">
            <MapPin />
            <span>Pune | Mahabaleshwar</span>
          </div>

          <div className="contactItem">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <rect
                x="3"
                y="3"
                width="18"
                height="18"
                rx="5"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle
                cx="12"
                cy="12"
                r="4"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="17.5" cy="6.5" r="1.4" fill="currentColor" />
            </svg>

            <a href={instagramUrl} target="_blank">
              @dassetatelier
            </a>
          </div>
        </div>
      </section>

      <footer>
        <div className="brand footerBrand">
          <img src="/images/logo.png" alt="D' Asset Atelier Logo" />
          <div>
            <h1>D' Asset Atelier</h1>
            <p>Architecture & Interior Design Studio</p>
          </div>
        </div>

        <p>© 2026 D' Asset Atelier. All Rights Reserved.</p>
      </footer>
    </main>
  );
}