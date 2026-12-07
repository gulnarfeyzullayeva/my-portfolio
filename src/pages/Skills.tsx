function Skills() {
  const skillCategories=[
    {
      title: "Languages",
      skills: ["HTML", "CSS", "JavaScript", "TypeScript"],
    },
    {
      title: "Frameworks & Libraries",
      skills: ["React", "React Router", "Redux Toolkit"],
    },
    {
      title: "Tools",
      skills: ["Git", "GitHub", "VS Code", "Vite"],
    },
  ]
  return (
    <section className="skills">
      <div className="section-heading">
        <h1>My Skills</h1>
        <p>Technologies and tools I work with.</p>
        <div className="skills-container">
          {skillCategories.map((category)=>(
            <div className="skill-category" key={category.title}>
              <h3>{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill)=>(
                  <div className="skill-card" key={skill}>{skill}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills