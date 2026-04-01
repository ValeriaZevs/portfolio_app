import React from 'react';

function ProjectList({ projects }) {
  if (!projects) return null;

  return (
    <div className="project-list">
      {projects.map((project, index) => (
        <img
          key={index}
          src={project.img}
          alt={project.category}
          className="project-list__item"
        />
      ))}
    </div>
  );
}

export default ProjectList;