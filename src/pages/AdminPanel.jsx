import { useState, useEffect } from "react";
import useAdminStore from "../store/useAdminStore";
import ExperienceComponent from "../components/ExperienceComponent.jsx";
import EducationComponent from "../components/EducationComponent.jsx";
import ProjectComponent from "../components/ProjectComponent.jsx";
import BlogComponent from "../components/BlogComponent.jsx";

const AdminPanel = () => {
  const { experiences, fetchExperiences, education,blogs, fetchEducation, projects, fetchProjects, deleteExperience, deleteEducation, deleteProject,fetchBlogs,deleteBlog } = useAdminStore();
  const [tab, setTab] = useState("experience");

  useEffect(() => {
    fetchExperiences();
    fetchEducation();
    fetchProjects();
    fetchBlogs();
  }, []);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-start bg-gradient-to-br from-gray-900 via-indigo-950 to-black text-white">
      <div className="w-full max-w-6xl p-8 bg-gray-800/50 shadow-xl rounded-xl mt-8 border border-indigo-500/20">
        <h1 className="text-4xl font-extrabold text-center mb-8 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-600">Admin Paneli</h1>

        {/* Tab Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <button 
            onClick={() => setTab("experience")} 
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${tab === "experience" 
              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30" 
              : "bg-gray-700 text-gray-300 hover:bg-gray-600"}`}
          >
            Deneyimler
          </button>
          <button 
            onClick={() => setTab("education")} 
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${tab === "education" 
              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30" 
              : "bg-gray-700 text-gray-300 hover:bg-gray-600"}`}
          >
            Eğitim
          </button>
          <button 
            onClick={() => setTab("projects")} 
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${tab === "projects" 
              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30" 
              : "bg-gray-700 text-gray-300 hover:bg-gray-600"}`}
          >
            Projeler
          </button>
          <button 
            onClick={() => setTab("blogs")} 
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${tab === "blogs" 
              ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30" 
              : "bg-gray-700 text-gray-300 hover:bg-gray-600"}`}
          >
            Bloglar
          </button>
        </div>

        {/* Render the appropriate tab content */}
        {tab === "experience" && <ExperienceComponent experiences={experiences} fetchExperiences={fetchExperiences} deleteExperience={deleteExperience} />}
        {tab === "education" && <EducationComponent education={education} fetchEducation={fetchEducation} deleteEducation={deleteEducation} />}
        {tab === "projects" && <ProjectComponent projects={projects} fetchProjects={fetchProjects} deleteProject={deleteProject} />}
        {tab === "blogs" && <BlogComponent blogs={blogs} fetchBlogs={fetchBlogs} deleteBlog={deleteBlog} />}
      </div>
    </div>
  );
};

export default AdminPanel;
