import { motion } from "framer-motion";

function ProjectCard({ project, onOpen, onDelete }) {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <motion.div 
      className="project-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ 
        y: -12,
        rotateX: 5,
        rotateY: -2,
        transition: { duration: 0.4 }
      }}
    >
      <div className="project-card-preview">
        {project.generatedCode ? (
          <iframe
            srcDoc={project.generatedCode}
            sandbox=""
            title={project.title}
            className="project-card-iframe"
          />
        ) : (
          <div className="project-card-empty-preview">
            <div className="project-card-empty-icon">&lt;/&gt;</div>
            <span>No preview yet</span>
          </div>
        )}
      </div>
      <div className="project-card-info">
        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-date">
          Updated {formatDate(project.updatedAt)}
        </p>
      </div>
      <div className="project-card-actions">
        <button
          className="project-card-open"
          onClick={() => onOpen(project._id)}
        >
          Open Project
        </button>
        <button
          className="project-card-delete"
          onClick={() => onDelete(project._id)}
          title="Delete project"
        >
          &times;
        </button>
      </div>
    </motion.div>
  );
}

export default ProjectCard;
