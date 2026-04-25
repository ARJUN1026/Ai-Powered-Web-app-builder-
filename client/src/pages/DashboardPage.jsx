import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ToastContext } from "../context/ToastContext.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import Background3D from "../components/Background3D.jsx";
import DashboardHero from "../components/DashboardHero.jsx";
import {
  getProjects,
  createProject,
  deleteProject,
} from "../services/projectService.js";
import "../styles/dashboard.css";

function DashboardPage() {
  const navigate = useNavigate();
  const { showToast } = useContext(ToastContext);

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (err) {
        showToast("Failed to load projects.", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const handleNewProject = async () => {
    try {
      const project = await createProject();
      navigate(`/builder/${project._id}`);
    } catch (err) {
      showToast("Failed to create project.", "error");
    }
  };

  const handleOpen = (id) => {
    navigate(`/builder/${id}`);
  };

  const handleDelete = async (id) => {
    try {
      await deleteProject(id);
      setProjects(projects.filter((p) => p._id !== id));
      showToast("Project deleted.", "success");
    } catch (err) {
      showToast("Failed to delete project.", "error");
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner" />
        <p>Initializing Your Workspace...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <Background3D />
      
      <DashboardHero onNewProject={handleNewProject} />
      
      <div className="dashboard-inner">
        <motion.div 
          className="dashboard-header"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <h1 className="dashboard-title">Your Projects</h1>
            <p className="dashboard-subtitle">
              {projects.length} AI-Synthesized Project{projects.length !== 1 ? "s" : ""}
            </p>
          </div>
          <button className="dashboard-new-btn" onClick={handleNewProject}>
            + Create New App
          </button>
        </motion.div>

        <AnimatePresence>
          {projects.length === 0 ? (
            <motion.div 
              className="dashboard-empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <div className="dashboard-empty-icon">⚛</div>
              <h2 className="dashboard-empty-title">Clean Slate</h2>
              <p className="dashboard-empty-subtitle">
                Your digital inventory is empty. Start a new synthesis to begin your next project.
              </p>
              <button className="dashboard-new-btn" onClick={handleNewProject}>
                Begin Synthesis
              </button>
            </motion.div>
          ) : (
            <motion.div 
              className="dashboard-grid"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 }
                }
              }}
            >
              {projects.map((project) => (
                <ProjectCard
                  key={project._id}
                  project={project}
                  onOpen={handleOpen}
                  onDelete={handleDelete}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default DashboardPage;
