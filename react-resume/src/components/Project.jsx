export default function Project(props){
   
    return (
   
        <section className="project-card">
            <h3 className="project-title">{props.title}</h3>
            <p className="project-description">{props.description}</p>
            <p className="project-tech">
                <strong>Technologies:</strong> {props.tech}
            </p>
            <a 
                href={props.link} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="project-link"
            >
                View Project
            </a>
        </section>
    );
};

// Alternatively we could spell it out 

// export default function Project({ title, description, tech, link }){
   
//     return (
   
//         <div className="project-card">
//             <h3 className="project-title">{title}</h3>
//             <p className="project-description">{description}</p>
//             <p className="project-tech">
//                 <strong>Technologies:</strong> {tech}
//             </p>
//             <a 
//                 href={link} 
//                 target="_blank" 
//                 rel="noopener noreferrer" 
//                 className="project-link"
//             >
//                 View Project
//             </a>
//         </div>
//     );
// };