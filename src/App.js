import React from "react";
import "./App.css";
import MyPhoto from "./Lizi_abaidze.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMapMarkerAlt,
  faPhone,
  faEnvelope,
  faBook,
  faVideo,
  faCode,
  faCubes,
  faDatabase,
  faExchangeAlt,
  faVial,
  faTools,
  faPlug,
  faUser,
  faGraduationCap,
  faProjectDiagram,
  faStar,
  faLanguage,
  faHeart,
} from "@fortawesome/free-solid-svg-icons";
import { faLinkedin, faTiktok } from "@fortawesome/free-brands-svg-icons";

function App() {
  const sections = [
    { id: "about", title: "About", icon: faUser },
    { id: "skills", title: "Technical Skills", icon: faCode },
    { id: "experience", title: "Professional Experience", icon: faStar },
    { id: "education", title: "Education", icon: faGraduationCap },
    { id: "projects", title: "Projects", icon: faProjectDiagram },
    { id: "additional", title: "Additional Experience", icon: faStar },
    { id: "languages", title: "Languages", icon: faLanguage },
    { id: "hobbies", title: "Hobbies & Interests", icon: faHeart },
  ];

  return (
    <div>
      <nav className="navbar">
        {sections.map(section => (
          <a key={section.id} href={`#${section.id}`}>
            {section.title.split(" ")[0]}
          </a>
        ))}
      </nav>

      <div className="profile-card">
        <img src={MyPhoto} alt="Lizi Abaidze" className="profile-img" />
        <h1>Lizi Abaidze</h1>
        <h2>Junior .NET Developer</h2>
        <div className="contact">
          <span><FontAwesomeIcon icon={faMapMarkerAlt} /> Tbilisi, Georgia</span>
          <span><FontAwesomeIcon icon={faPhone} /> 598-17-14-88</span>
          <span><FontAwesomeIcon icon={faEnvelope} /> Lizziabaidze@gmail.com</span>
          <span>
            <a href="https://www.linkedin.com/in/lizi-abaidze-90290124a/" target="_blank" rel="noopener noreferrer">
              <FontAwesomeIcon icon={faLinkedin} /> LinkedIn
            </a>
          </span>
        </div>
      </div>

      <div className="container">
        <Section id="about" title="About" icon={faUser}>
          <ul>
            <li>Junior .NET Developer working on financial transaction systems.</li>
            <li>Skilled in C#, SQL, RabbitMQ, and background job development.</li>
            <li>Passionate about clean code and impactful solutions.</li>
            <li>Active learner exploring full-stack development with .NET and React.</li>
            <li>Passionate about mobile development, and my current goal is to deepen my skills by learning React Native.</li>
          </ul>
        </Section>

        <Section id="skills" title="Technical Skills" icon={faCode}>
          <ul className="skills">
            <li><FontAwesomeIcon icon={faCode} /> <b>Languages:</b> C#, SQL, JavaScript (React)</li>
            <li><FontAwesomeIcon icon={faCubes} /> <b>Frameworks & Libraries:</b> .NET Core, ASP.NET, Entity Framework, React</li>
            <li><FontAwesomeIcon icon={faDatabase} /> <b>Databases:</b> MS SQL Server</li>
            <li><FontAwesomeIcon icon={faExchangeAlt} /> <b>Messaging & Queues:</b> RabbitMQ</li>
            <li><FontAwesomeIcon icon={faVial} /> <b>Testing:</b> xUnit, MSTest</li>
            <li><FontAwesomeIcon icon={faTools} /> <b>Tools:</b> Git, VS, VS Code, Jira, Postman</li>
            <li><FontAwesomeIcon icon={faPlug} /> <b>Other:</b> REST APIs, background jobs, async programming</li>
          </ul>
        </Section>

        <Section id="experience" title="Professional Experience" icon={faStar}>
          <Job 
            company="JSC BasisBank" 
            location="Tbilisi" 
            role="Junior .NET Developer" 
            date="September 2024 -- Present" 
            tasks={[
              "Develop and maintain backend systems for Cash-In kiosk.",
              "Write and optimize C# code.",
              "Improve SQL queries and stored procedures.",
              "Build and maintain background jobs.",
              "Implement unit tests.",
              "Work with RabbitMQ.",
              "Collaborate in Agile teams."
            ]}
          />
          <Job 
            company="Silknet" 
            location="Tbilisi" 
            role="Troubleshooter" 
            date="Dec 2023 -- June 2024" 
            tasks={["Diagnosed and resolved technical issues for customers."]}
          />
        </Section>

        <Section id="education" title="Education" icon={faGraduationCap}>
          <ul>
            <li><b>BTU, IT Faculty</b> — Studied September to December 2022</li>
            <li><b>Courses:</b> C# .NET Core 8 with MS SQL Complete Beginner to Master 2024 (Udemy)</li>
            <li>Currently studying React Native at AlgoUni</li>
          </ul>
        </Section>

        <Section id="projects" title="Projects" icon={faProjectDiagram}>
          <ul>
            <li><b>Personal Full-Stack Project:</b> Building a web application using .NET and React, exploring full-stack development, feature design, and deployment.</li>
          </ul>
        </Section>

        <Section id="additional" title="Additional Experience" icon={faStar}>
          <ul>
            <li>Participated in Clevertone Technology Camp, deepening understanding of startups and tackling real-world tech challenges.</li>
          </ul>
        </Section>

        <Section id="languages" title="Languages" icon={faLanguage}>
          <ul>
            <li><b>Georgian:</b> Native</li>
            <li><b>English:</b> B2 (Upper Intermediate)</li>
          </ul>
        </Section>

        <Section id="hobbies" title="Hobbies & Interests" icon={faHeart}>
          <ul>
            <li><FontAwesomeIcon icon={faBook} /> Writing notes in diary</li>
            <li><FontAwesomeIcon icon={faVideo} /> Videography</li>
            <li><FontAwesomeIcon icon={faTiktok} /> Sharing programming knowledge on TikTok (@programming_contentt)</li>
            <li><FontAwesomeIcon icon={faTiktok} /> Nature videography on TikTok (@lizza_aab)</li>
          </ul>
        </Section>
      </div>
    </div>
  );
}

const Section = ({ id, title, icon, children }) => (
  <section className="card" id={id}>
    <h3><FontAwesomeIcon icon={icon} style={{ marginRight: "8px", color:"#ff7e5f" }} /> {title}</h3>
    {children}
  </section>
);

const Job = ({ company, location, role, date, tasks }) => (
  <div className="job">
    <h4>{company} <span className="location">[{location}]</span></h4>
    <p><b>{role}</b> <span className="date">{date}</span></p>
    <ul>
      {tasks.map((task, idx) => <li key={idx}>{task}</li>)}
    </ul>
  </div>
);

export default App;
