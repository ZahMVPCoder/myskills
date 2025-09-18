// Import React hooks and functions
import { createContext, useState } from "react";

// Import the starting data for projects (an array of objects)
import initialProjects from "../lib/projects.js";

// Create a new Context so we can share project data across components
const ProjectContext = createContext();

// Define the provider component that will wrap around children
export function ProjectProvider({ children }) {
  // Set up state for projects, initialized with the imported data
  const [projects, setProjects] = useState(initialProjects);

  // Function to add a new project to the list
  const addProject = (newProject) => {
    setProjects((prev) => [...prev, newProject]);
  };

  // Function to delete a project by its index in the array
  const deleteProject = (index) => {
    setProjects((prev) => prev.filter((_, i) => i !== index));
  };

  // Function to update a project at a specific index
  const updateProject = (index, updatedProject) => {
    setProjects((prev) =>
      prev.map((project, i) => (i === index ? updatedProject : project))
    );
  };

  // Collect everything into one object so children can use it
  const value = {
    projects,      // the current list of projects
    addProject,    // function to add projects
    deleteProject, // function to delete projects
    updateProject, // function to update projects
  };

  // Provide the value to all child components wrapped in ProjectProvider
  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
}

// Custom hook to access the ProjectContext in other components
export function useProjects(){
    // This is where you'll usually write:
    // return useContext(ProjectContext);
}
