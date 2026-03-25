import React from "react";
import "./skills.css";
import UIDesign from "../../assets/ui-design.png";
import WebDesign from "../../assets/website-design.png";
import AppDesign from "../../assets/app-design.png";
import NewsWebsite from "../../assets/image.png";
import SocialGarden from "../../assets/Screenshot 2025-04-24 172150.png";

const Skills = () => {
  return (
    <section id="skills">
      <span className="skillTitle">What I do</span>
      <span className="skillDesc">
        I am a software developer and designer specializing in creating
        responsive websites and mobile applications. My focus is clean UX,
        performance, and maintainable code.
      </span>

      <div className="skillBars">
        <div className="skillBar">
          <img src={UIDesign} alt="UI/UX Design" className="skillBarImg" />
          <div className="skillBarText">
            <h2>UI/UX Design</h2>
            <p>I design intuitive interfaces, prototypes, and design systems.</p>
          </div>
        </div>

        <div className="skillBar">
          <img src={WebDesign} alt="Website Design" className="skillBarImg" />
          <div className="skillBarText">
            <h2>Website Development</h2>
            <p>Full-stack web apps, APIs, and modern responsive front-ends.</p>
          </div>
        </div>

        <div className="skillBar">
          <img src={AppDesign} alt="App Design" className="skillBarImg" />
          <div className="skillBarText">
            <h2>App Development</h2>
            <p>Cross-platform mobile apps with delightful interactions.</p>
          </div>
        </div>
      </div>

      {/* Qualifications — fictional as requested
      <div className="timeline">
        <div className="tRow left">
          <div className="tBullet" />
          <div className="tCard">
            <h4>Senior Front-End Engineer — Nebula Labs</h4>
            <span>2023 – Present</span>
            <p>Led redesigns with React + animations; cut CLS by 42%.</p>
          </div>
        </div>
        <div className="tRow right">
          <div className="tBullet" />
          <div className="tCard">
            <h4>M.Sc. Human-Computer Interaction</h4>
            <span>University of Polaris — 2022</span>
            <p>Thesis on motion design and perceived performance.</p>
          </div>
        </div>
        <div className="tRow left">
          <div className="tBullet" />
          <div className="tCard">
            <h4>Full-Stack Developer — Orbit Studio</h4>
            <span>2020 – 2023</span>
            <p>Built design-to-code pipelines; improved Lighthouse scores 95+.</p>
          </div>
        </div>
        <div className="tRow right">
          <div className="tBullet" />
          <div className="tCard">
            <h4>B.Sc. Computer Science</h4>
            <span>Arcturus Institute — 2020</span>
            <p>Graduated with distinction; robotics & web specialization.</p>
          </div>
        </div>
      </div> */}

      {/* Projects */}
      <div className="projectsSection">
        <h2 className="projectsTitle">Projects I’ve Built</h2>

        <div className="projectBox">
          <a href="https://news-web-rose.vercel.app/" target="_blank" rel="News website front page">
            <img src={NewsWebsite} alt="News Website" className="projectImage" />
          </a>
          <p className="projectDesc">
            A responsive news platform with category filters (World, Politics, Canada,
            Indigenous, and more) and a clean reading experience.
          </p>
        </div>

        <div className="projectBox">
          <a
            href="https://expo.dev/accounts/jashansran2581/projects/socialgarden/builds/478f9d68-a50a-4458-9124-492f79980557"
            target="_blank"
            rel="Scoial garden app photo"
          >
            <img src={SocialGarden} alt="Social Garden App" className="projectImage" />
          </a>
          <p className="projectDesc">
            Connects growers with land owners for renting garden space. Chat and payment flows included.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
