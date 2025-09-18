// Import the "Project" component so we can use it inside this file
import Project from './Project';

// Import the list of project data (array of objects) from another file
import projects from '../lib/project.js';

//export the ProjectList component
export default function ProjectList() {

    // This function returns JSX that React will render
    return (
        <section className="projects-container">
            <h2>Projects</h2>

            <section className="projects-grid">
                { projects.map((project, index) => (

                // The key helps React keep track of which items change
                    <Project
                        key={index} // finds React’s list rendering
                        title={project.title} // pass the title of the project
                        description={project.description} // pass the description
                        tech={project.tech} // pass the technologies used
                        link={project.link} // pass the project link
                    />
                ))}

            </section>
        </section>
    );
};
