import React from "react";
import "./Tech.css";

// Import all your imaassets/images
import spring from "../../assets/images/spring.png";
import java from "../../assets/images/java.png";
import mySql from "../../assets/images/mysql.png";
import angular from "../../assets/images/angular.png";
import html from "../../assets/images/html.png";
import css from "../../assets/images/css.png";
import hibernate from "../../assets/images/hibernate.png";
import javaScript from "../../assets/images/javaScript.png";
import git from "../../assets/images/git.png";
import python from "../../assets/images/python.png";
import genAi from "../../assets/images/gen-ai.png";
import springAi from "../../assets/images/spring-ai.png";
import jquery from "../../assets/images/jquery.png";
import bootstrap from "../../assets/images/bootstrap.png";
import django from "../../assets/images/django.png";
import flask from "../../assets/images/flask.png";
import datajpa from "../../assets/images/datajpa.png";

export const Tech = () => {
  const technologies = [
    { name: "Angular", icon: angular },
    { name: "Generative AI", icon: genAi },
    { name: "Java", icon: java },
    { name: "Spring Framework", icon: spring },
    { name: "Spring AI", icon: springAi },
    { name: "Data JPA", icon: datajpa },
    { name: "MySQL", icon: mySql },
    { name: "Hibernate", icon: hibernate },
    { name: "Python", icon: python },
    { name: "Django", icon: django },
    { name: "Flask", icon: flask },
    { name: "JavaScript", icon: javaScript },
    { name: "jQuery", icon: jquery },
    { name: "HTML5", icon: html },
    { name: "CSS3", icon: css },
    { name: "Bootstrap", icon: bootstrap },
    { name: "Git", icon: git },
  ];

  return (
    <div className="skill-inner">
      <div className="heading text-center">
        <h2>
          We
          <span> Teach</span>
        </h2>
      </div>
      <div className="marquee-container">
        <div className="marquee-content">
          {technologies.map((tech, index) => (
            <div className="skill-box" key={index}>
              <div className="skill-title">
                <div className="skill-img">
                  <img src={tech.icon} className="skill-icon" alt={tech.name} />
                </div>
                <h3>{tech.name}</h3>
              </div>
            </div>
          ))}
          {/* Duplicate for seamless looping */}
          {technologies.map((tech, index) => (
            <div className="skill-box" key={`duplicate-${index}`}>
              <div className="skill-title">
                <div className="skill-img">
                  <img src={tech.icon} className="skill-icon" alt={tech.name} />
                </div>
                <h3>{tech.name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};