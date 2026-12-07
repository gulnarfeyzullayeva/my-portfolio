import {useState, useEffect} from "react";
import {projects} from "../data/projects";
import ProjectCard from "../components/ProjectCard";

function Projects() {
  const [search, setSearch] = useState(()=>{
    return localStorage.getItem("projectSearch") || "";
  });
  useEffect(()=>{
    localStorage.setItem("projectSearch", search);
  }, [search]);
  
  const filteredProjects = projects.filter((project)=> project.title.toLowerCase().includes(search.toLowerCase()) || project.technologies.some((tech)=>tech.toLowerCase().includes(search.toLowerCase())));

  function handleClear(){
    setSearch("");
  }
  return (
    <section className="projects">
      <div className="section-heading">
        <h1>My Projects</h1>
        <p>A collection of projects I've worked on.</p>
      </div>
      <div className="search-box">
        <div className="search">
          <input type="text" placeholder="Search by project name or technology..." value={search} onChange={(e)=>setSearch(e.target.value)}/>
        </div>
        <button className="clear-btn" onClick={handleClear}>Clear</button>
      </div>
      <div className="results-info">
        <p>Showing {filteredProjects.length} projects</p>
      </div>
      {filteredProjects.length > 0 ? (
        <div className="project-lists">
          {filteredProjects.map((project)=>(
            <ProjectCard key={project.id} project={project}/>
          ))}
        </div>
      ) : (
        <div className="no-results">
          <h2>Not Found</h2>
          <p>Try searching for another project or technology.</p>
          <button onClick={handleClear}>Show All Projects</button>
        </div>
      )}
    </section>
  )
}

export default Projects
