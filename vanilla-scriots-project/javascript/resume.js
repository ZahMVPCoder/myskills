const app = document.getElementById("app");

console.log("DEBUG::", app);

app.innerHTML = `
<section>
    <h1>My Projects</h1>
    <article>This is my article</article>
</section>
`;

console.log("Get the array length", projects.length);

const projectsHTML = projects.map(({ title, description, tech, link }) => `
    <section class="projects">
        <h3>${title}</h3>
        <p class="description">${description}</p>
        <p class="tech-stack"><strong>Technologies:</strong> ${tech}</p>
        <a href="${link}" target="_blank" rel="noopener noreferrer" class="project-link">
            View Project
        </a>
    </section>
`).join('');

// Optionally, append to the page
app.innerHTML += projectsHTML;
