
import React, { useEffect, useRef } from "react";
import { Team } from "../Team/Team";
import "./About.css";
import { Gallery } from "../Gallery/Gallery";

export const About = () => {
  const countersStarted = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      const elements = document.querySelectorAll(
        ".about-page .fade-in, .about-page .slide-in, .about-page .zoom-in"
      );

      elements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < window.innerHeight - 150) {
          element.classList.add("active");
        }
      });
    };

    const startCounters = () => {
      if (countersStarted.current) return;

      countersStarted.current = true;

      const counters = document.querySelectorAll(
        ".about-page .counter"
      );

      counters.forEach((counter) => {
        const target = counter.getAttribute("data-target") || "0";
        const isPercentage = target.includes("%");
        const numericValue = parseInt(
          target.replace(/[^0-9]/g, ""),
          10
        );

        if (Number.isNaN(numericValue)) return;

        const duration = 2000;
        const frameDuration = 1000 / 60;
        const totalFrames = Math.round(duration / frameDuration);
        let frame = 0;

        const counterInterval = setInterval(() => {
          frame++;

          const progress = Math.min(frame / totalFrames, 1);
          const currentCount = Math.round(
            numericValue * progress
          );

          counter.textContent = isPercentage
            ? `${currentCount}%`
            : currentCount === numericValue
            ? `${currentCount}+`
            : currentCount;

          if (frame >= totalFrames) {
            clearInterval(counterInterval);
          }
        }, frameDuration);
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    const statsSection = document.querySelector(
      ".about-page .achievement-stats"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startCounters();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (statsSection) {
      observer.observe(statsSection);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="hero-content fade-in">
            <h1>
              Building Technology. <span>Empowering Talent.</span>
            </h1>

            <p className="hero-subtitle">
              We develop custom software solutions for businesses
              and empower aspiring professionals through industry-oriented
              IT training and practical learning.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-traditional" id="about">
        <div className="container">
          <div className="row align-items-center">
            <div className="about-image col-12 col-lg-6 fade-in">
              <div className="image-container">
                <img
                  src="https://raw.githubusercontent.com/x-workzdev/Xworkz-images/develop/Gallery/1.png"
                  alt="X-WORKZ team collaboration"
                  className="img-fluid rounded shadow"
                />
                <div className="image-overlay"></div>
              </div>
            </div>

            <div className="about-info col-12 col-lg-6 fade-in">
              <div className="section-tag">About Us</div>

              <h2>
                An IT Training & Custom Software Development Company
              </h2>

              <p>
                X-WORKZ is a technology-focused company combining
                software development expertise with industry-oriented
                IT education. We work with businesses to develop
                software applications based on their requirements.
              </p>

              <p>
                Alongside our software development services, we
                provide practical technical training, internships
                and career development opportunities to help
                aspiring professionals prepare for the IT industry.
              </p>

              <div className="highlight-box">
                <p>
                  "We build technology solutions for businesses
                  and develop skilled professionals for tomorrow."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="what-we-do">
        <div className="container">
          <div className="section-header text-center fade-in">
            <div className="section-tag">What We Do</div>

            <h2>
              Two Verticals. <span>One Vision.</span>
            </h2>

            <p className="subtitle">
              Combining technology innovation with professional
              skill development.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-12 col-md-6 zoom-in">
              <div className="business-card software-business">
                <div className="business-number">01</div>

                <div className="business-icon">
                  <i className="fas fa-laptop-code"></i>
                </div>

                <h3>Software Development</h3>

                <p>
                  We develop customized software applications
                  designed around business requirements,
                  helping organizations improve operations
                  and build digital capabilities.
                </p>

                <ul>
                  <li>Custom Software Development</li>
                  <li>Web Application Development</li>
                  <li>Enterprise Applications</li>
                  <li>Backend Development & REST APIs</li>
                  <li>Database Design & Integration</li>
                </ul>
              </div>
            </div>

            <div className="col-12 col-md-6 zoom-in">
              <div className="business-card training-business">
                <div className="business-number">02</div>

                <div className="business-icon">
                  <i className="fas fa-user-graduate"></i>
                </div>

                <h3>IT Training & Education</h3>

                <p>
                  We prepare aspiring technology professionals
                  through practical learning, technical training
                  and guidance from experienced industry
                  professionals.
                </p>

                <ul>
                  <li>Full Stack Development Training</li>
                  <li>Programming & Web Technologies</li>
                  <li>Database Management</li>
                  <li>Internships & Practical Projects</li>
                  <li>Career Development & Mentorship</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Software Development Capabilities */}
      <section className="software-capabilities">
        <div className="container">
          <div className="section-header text-center fade-in">
            <div className="section-tag">Software & Technology</div>

            <h2>
              Our <span>Software Development</span> Capabilities
            </h2>

            <p className="subtitle">
              Building customized digital solutions that address
              real business requirements.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-12 col-sm-6 col-lg-4 zoom-in">
              <div className="capability-card">
                <div className="capability-icon">
                  <i className="fas fa-code"></i>
                </div>
                <h4>Custom Software Development</h4>
                <p>
                  Applications designed and developed according
                  to specific business needs and workflows.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-4 zoom-in">
              <div className="capability-card">
                <div className="capability-icon">
                  <i className="fas fa-globe"></i>
                </div>
                <h4>Web Application Development</h4>
                <p>
                  Responsive and scalable web applications
                  built for modern business requirements.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-4 zoom-in">
              <div className="capability-card">
                <div className="capability-icon">
                  <i className="fas fa-building"></i>
                </div>
                <h4>Enterprise Solutions</h4>
                <p>
                  Business applications that help streamline
                  organizational processes and workflows.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-4 zoom-in">
              <div className="capability-card">
                <div className="capability-icon">
                  <i className="fas fa-network-wired"></i>
                </div>
                <h4>API Development & Integration</h4>
                <p>
                  Backend services, REST APIs and integrations
                  connecting applications and platforms.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-4 zoom-in">
              <div className="capability-card">
                <div className="capability-icon">
                  <i className="fas fa-database"></i>
                </div>
                <h4>Database Solutions</h4>
                <p>
                  Structured database design, data management
                  and application integration.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-4 zoom-in">
              <div className="capability-card">
                <div className="capability-icon">
                  <i className="fas fa-tools"></i>
                </div>
                <h4>Application Support</h4>
                <p>
                  Application improvements, maintenance and
                  technical enhancements based on requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Development Approach */}
      <section className="development-approach">
        <div className="container">
          <div className="section-header text-center fade-in">
            <div className="section-tag">Our Approach</div>

            <h2>
              Our Software <span>Development Process</span>
            </h2>

            <p className="subtitle">
              A structured approach to transforming business
              requirements into software solutions.
            </p>
          </div>

          <div className="development-steps">
            <div className="development-step zoom-in">
              <div className="step-number">01</div>
              <h4>Requirement Analysis</h4>
              <p>
                Understanding business goals, requirements
                and expected outcomes.
              </p>
            </div>

            <div className="development-step zoom-in">
              <div className="step-number">02</div>
              <h4>Planning & Design</h4>
              <p>
                Defining the application architecture,
                structure and development plan.
              </p>
            </div>

            <div className="development-step zoom-in">
              <div className="step-number">03</div>
              <h4>Development</h4>
              <p>
                Building the application using suitable
                technologies and development practices.
              </p>
            </div>

            <div className="development-step zoom-in">
              <div className="step-number">04</div>
              <h4>Testing</h4>
              <p>
                Validating functionality, identifying issues
                and improving application quality.
              </p>
            </div>

            <div className="development-step zoom-in">
              <div className="step-number">05</div>
              <h4>Deployment & Support</h4>
              <p>
                Delivering the solution and providing
                ongoing improvements as required.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="vision-mission">
        <div className="container text-center">
          <div className="section-header fade-in">
            <div className="section-tag">Our Purpose</div>

            <h2>
              Our <span>Vision & Mission</span>
            </h2>

            <p className="subtitle">
              Driving technology innovation and professional growth.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-12 col-md-6 zoom-in">
              <div className="vision-card">
                <div className="icon-wrapper">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.31-8.86c-1.77-.45-2.34-.94-2.34-1.67 0-.84.79-1.43 2.1-1.43 1.38 0 1.92.66 1.97 1.64h1.84c-.05-1.54-1.2-2.95-3.81-2.95-2.25 0-3.77 1.24-3.77 3.05 0 1.97 1.27 2.73 3.37 3.24 1.95.48 2.34 1.1 2.34 1.87 0 .77-.64 1.51-2.03 1.51-1.48 0-2.18-.64-2.28-1.64H8.04c.1 1.7 1.36 2.95 3.92 2.95 2.49 0 3.9-1.32 3.9-3.15 0-2.05-1.46-2.72-3.55-3.19z" />
                  </svg>
                </div>

                <h3>Our Vision</h3>

                <p>
                  To become a trusted technology partner for
                  businesses while empowering the next generation
                  of technology professionals through quality
                  education, innovation and practical experience.
                </p>
              </div>
            </div>

            <div className="col-12 col-md-6 zoom-in">
              <div className="mission-card">
                <div className="icon-wrapper">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                  </svg>
                </div>

                <h3>Our Mission</h3>

                <p>
                  To deliver reliable software solutions that
                  address real business needs and provide
                  industry-relevant technical education that
                  develops practical skills, confidence and
                  career opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="core-values">
        <div className="container text-center">
          <div className="section-header fade-in">
            <div className="section-tag">Our Foundation</div>

            <h2>
              Our <span>Core Values</span>
            </h2>

            <p className="subtitle">
              The principles that guide everything we do.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-12 col-sm-6 col-lg-3 zoom-in">
              <div className="value-card">
                <div className="value-icon excellence"></div>
                <h4>Excellence</h4>
                <p>
                  Delivering quality in software solutions,
                  training and professional outcomes.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-3 zoom-in">
              <div className="value-card">
                <div className="value-icon innovation"></div>
                <h4>Innovation</h4>
                <p>
                  Embracing evolving technologies and
                  continuously improving our capabilities.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-3 zoom-in">
              <div className="value-card">
                <div className="value-icon integrity"></div>
                <h4>Integrity</h4>
                <p>
                  Building trust through transparency,
                  responsibility and ethical practices.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-3 zoom-in">
              <div className="value-card">
                <div className="value-icon community"></div>
                <h4>Collaboration</h4>
                <p>
                  Working together with clients, students
                  and professionals to achieve shared goals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Training Philosophy */}
      <section className="training-philosophy">
        <div className="container text-center">
          <div className="section-header fade-in">
            <div className="section-tag">Our Education Approach</div>

            <h2>
              Our <span>Training Philosophy</span>
            </h2>

            <p className="subtitle">
              Learning by doing, growing by challenging.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-12 col-sm-6 col-lg-3 zoom-in">
              <div className="philosophy-card">
                <div className="philosophy-icon">✓</div>
                <h4>Industry-Relevant Curriculum</h4>
                <p>
                  Designed around current technology
                  and industry requirements.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-3 zoom-in">
              <div className="philosophy-card">
                <div className="philosophy-icon">✓</div>
                <h4>Hands-On Projects</h4>
                <p>
                  Practical applications that strengthen
                  technical knowledge.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-3 zoom-in">
              <div className="philosophy-card">
                <div className="philosophy-icon">✓</div>
                <h4>Personalized Mentorship</h4>
                <p>
                  Guidance and support from experienced
                  technology professionals.
                </p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-lg-3 zoom-in">
              <div className="philosophy-card">
                <div className="philosophy-icon">✓</div>
                <h4>Career Support</h4>
                <p>
                  Career guidance and placement assistance
                  for aspiring professionals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <Gallery />

      {/* Team Section */}
      <section className="team-integrated">
        <div className="container">
          <Team />
        </div>
      </section>

      {/* Achievements */}
      <section className="achievement-stats">
        <div className="container">
          <div className="section-header slide-in left">
            <div className="section-tag">Our Impact</div>

            <h2>
              Our <span>Achievements</span>
            </h2>
          </div>

          <div className="stats-container">
            <div className="stat-card zoom-in">
              <div className="stat-icon">
                <i className="fas fa-user-graduate"></i>
              </div>

              <h3 className="counter" data-target="1000+">
                0
              </h3>

              <p>Students Trained</p>
            </div>

            <div
              className="stat-card zoom-in"
              style={{ animationDelay: "0.1s" }}
            >
              <div className="stat-icon">
                <i className="fas fa-briefcase"></i>
              </div>

              <h3 className="counter" data-target="95%">
                0%
              </h3>

              <p>Placement Rate</p>
            </div>

            <div
              className="stat-card zoom-in"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="stat-icon">
                <i className="fas fa-handshake"></i>
              </div>

              <h3 className="counter" data-target="50+">
                0
              </h3>

              <p>Industry Partners</p>
            </div>

            <div
              className="stat-card zoom-in"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="stat-icon">
                <i className="fas fa-calendar-alt"></i>
              </div>

              <h3 className="counter" data-target="10+">
                0
              </h3>

              <p>Years Experience</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
