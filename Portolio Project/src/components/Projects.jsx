import React from "react";

function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Example Projects</h2>
      <div className="project-card">
        <div className="project-content">
          <h3>Example Project</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Built with React and CSS, featuring sleek UI and glowing animations.
          </p>
        </div>
        <div className="project-preview"></div>
      </div>
      <div className="project-card">
        <div className="project-preview"></div>
        <div className="project-content">
          <h3>Example Project</h3>
          <p>
            A beautifully designed portfolio showcasing modern design 
            and interactive front-end engineering skills.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Projects;
