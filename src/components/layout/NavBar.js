
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import "./NavBar.css";

// Scroll to top when the route changes
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function NavBar() {
  const [click, setClick] = useState(false);
  const location = useLocation();

  const handleClick = () => {
    setClick((previous) => !previous);
  };

  const closeMobileMenu = () => {
    setClick(false);
  };

  const handleNavClick = (path) => {
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: "smooth" });

      if (path === "/feedback") {
        window.location.reload();
      }
    }

    closeMobileMenu();
  };

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        click &&
        !event.target.closest(".nav-menu") &&
        !event.target.closest(".menu-icon")
      ) {
        setClick(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [click]);

  // Close menu with Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setClick(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Prevent background scrolling when menu is open
  useEffect(() => {
    document.body.classList.toggle("menu-open", click);

    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [click]);

  return (
    <>
      <ScrollToTop />

      <nav className="navbar">
        <Link
          to="/"
          className="navbar-logo"
          onClick={() => handleNavClick("/")}
        >
          <img
            src="https://x-workz.com/Logo.png"
            width="140"
            height="70"
            alt="Xworkz"
            className="logo-img"
          />
        </Link>

        <button
          type="button"
          className="menu-icon"
          onClick={handleClick}
          aria-label={click ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={click}
          aria-controls="primary-navigation"
        >
          <i className={click ? "fas fa-times" : "fas fa-bars"} />
        </button>

        <ul
          id="primary-navigation"
          className={click ? "nav-menu active" : "nav-menu"}
        >
          <li className="nav-item">
            <Link
              to="/register"
              className="nav-links"
              onClick={() => handleNavClick("/register")}
            >
              <span className="register-btn">Register</span>
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/" className="nav-links" onClick={() => handleNavClick("/")}>
              Home
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/about" className="nav-links" onClick={() => handleNavClick("/about")}>
              About
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/softwares" className="nav-links" onClick={() => handleNavClick("/softwares")}>
              Softwares
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/courses" className="nav-links" onClick={() => handleNavClick("/courses")}>
              Courses
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/batches" className="nav-links" onClick={() => handleNavClick("/batches")}>
              Batches
            </Link>
          </li>

          {/* <li className="nav-item">
            <Link to="/directions" className="nav-links" onClick={() => handleNavClick("/directions")}>
              Directions
            </Link>
          </li> */}

          <li className="nav-item">
            <Link to="/reviews" className="nav-links" onClick={() => handleNavClick("/reviews")}>
              Reviews
            </Link>
          </li>

          <li className="nav-item">
            <Link
              to="/interviewQuestions"
              className="nav-links"
              onClick={() => handleNavClick("/interviewQuestions")}
            >
              Interview Questions
            </Link>
          </li>

          <li className="nav-item">
            <Link to="/feedback" className="nav-links" onClick={() => handleNavClick("/feedback")}>
              Feedback
            </Link>
          </li>
        </ul>

        <div className="header-social-icon">
          <a href="https://www.facebook.com/xworkzdevelopmentcenter/" aria-label="Facebook">
            <i className="fab fa-facebook-f facebook-bg facebook"></i>
          </a>

          <a href="https://twitter.com/workz_x" aria-label="Twitter">
            <i className="fab fa-twitter twitter twitter-bg"></i>
          </a>

          <a href="https://www.instagram.com/xworkzraj" aria-label="Instagram">
            <i className="fab fa-instagram instagram-bg"></i>
          </a>

          <a href="https://www.linkedin.com/company/x-workz-odc/" aria-label="LinkedIn">
            <i className="fab fa-linkedin linkedin-bg linkedin"></i>
          </a>
        </div>
      </nav>
    </>
  );
}

export default NavBar;
