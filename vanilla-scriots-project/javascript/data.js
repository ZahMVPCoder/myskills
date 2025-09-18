const projects = [
    {
        title: "Project Beta: Task Management App",
        description: "An intuitive task management app with drag-and-drop functionality and project-based organization. Built with a focus on a smooth and fast user experience.",
        tech: "Vue.js, Firebase, CSS Grid", 
        link: "https://s4-three.vercel.app/"
    },
    {
        title: "Project Alpha: E-commerce Platform",
        description: "A full-stack e-commerce website featuring user authentication, a product catalog, and a secure checkout process. The back-end is a robust RESTful API, and the front-end is a responsive single-page application.",
        tech: "React.js, Node.js, Express, MongoDB", 
        link: "https://s4-three.vercel.app/"
    }, 
    {
        title: "Project Gamma: Data Visualization Dashboard",
        description: "An interactive data visualization dashboard that renders complex data from a public API into charts and graphs using D3.js. Users can filter data to gain insights.",
        tech: "D3.js, JavaScript (ES6+), HTML5, CSS3", 
        link: "https://s4-three.vercel.app/"
    }
];
const app = document.getElementById("Javapro");

const projectsHTML = projects.map(({ title, description, tech, link }) => `
        <article class="project-card">
            <h3>${title}</h3>
            <p class="description">${description}</p>
            <p class="tech-stack"><strong>Technologies:</strong> ${tech}</p>
            <a href="${link}" target="_blank" rel="noopener noreferrer" class="project-link">
                View Project
            </a>
        </article>
    `).join('');
    console.log(projectsHTML);
       app.innerHTML = `
            <h2>My Projects</h2>
            <div class="projects-grid">
                ${projectsHTML}
            </div>
        `;

