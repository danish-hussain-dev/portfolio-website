import styles from "./ProjectsStyles.module.css";
import code from "../../assets/code.png";
import clouds from "../../assets/clouds.png";
import web from "../../assets/web-design.png";
import todo from "../../assets/todo.png";
import ProjectCard from "../../common/ProjectCard";

const Projects = () => {
  return (
    <section id="projects" className={styles.container}>
      <h1 className="sectionTitle">Projects</h1>
      <div className={styles.projectsContainer}>
        <ProjectCard
          link="https://github.com/danish-hussain-dev/html-css-projects"
          src={web}
          h3="HTML-CSS"
          p="Collection of responsive and creative HTML/CSS projects"
        />
        <ProjectCard
          link="https://github.com/danish-hussain-dev/html-css-projects"
          src={code}
          h3="Javascript"
          p="Projects showcasing DOM manipulation, APIs, async programming, and more"
        />
        <ProjectCard
          link="https://github.com/danish-hussain-dev/weather-app"
          src={clouds}
          h3="Weather App (REACT)"
          p="Weather search application built with React and the OpenWeatherMap API"
        />
        <ProjectCard
          link="https://github.com/danish-hussain-dev/to-do-app"
          src={todo}
          h3="To-Do-App (REACT)"
          p="To-do app with add, delete, and reorder tasks and local storage"
        />
      </div>
    </section>
  );
};

export default Projects;
