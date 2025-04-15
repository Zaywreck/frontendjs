import { useState, useEffect } from "react";
import axios from "axios";
import { baseUrlAdmin } from "../lib/constants";

const ProjectComponent = ({ projects, fetchProjects, deleteProject }) => {
  const [newProject, setNewProject] = useState({
    title: "",
    description: "",
    imageUrl: "",
    projectUrl: "",
  });
  const [error, setError] = useState("");
  const [editingProject, setEditingProject] = useState(null);
  const baseUrl = baseUrlAdmin;

  useEffect(() => {
    fetchProjects(); // Fetch projects when component mounts or updates
  }, [fetchProjects]);

  // Add new project
  const addProject = async () => {
    try {
      await axios.post(baseUrl + "projects", newProject);
      fetchProjects(); // Refresh list
      setNewProject({
        title: "",
        description: "",
        imageUrl: "",
        projectUrl: "",
      });
      setError(""); // Reset error
    } catch (err) {
      setError("Proje eklerken bir hata oluştu.");
      console.log(err);
    }
  };

  // Update project
  const updateProject = async () => {
    try {
      await axios.put(baseUrl + `projects/${editingProject.id}`, newProject);
      console.log("Proje güncellendi:", newProject);
      console.log("Proje:", editingProject);
      fetchProjects(); // Refresh list after update
      setEditingProject(null); // Reset editing state
      setNewProject({
        title: "",
        description: "",
        imageUrl: "",
        projectUrl: "",
      });
      setError(""); // Reset error
    } catch (err) {
      setError("Proje güncellerken bir hata oluştu.");
      console.log(err);
    }
  };

  // Handle edit button click
  const handleEdit = (project) => {
    setEditingProject(project); // Set the project to edit
    setNewProject({
      title: project.title,
      description: project.description,
      imageUrl: project.imageUrl,
      projectUrl: project.projectUrl,
    }); // Pre-fill the form with selected project data
  };
  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 mb-6">
        {editingProject ? "Projeyi Güncelle" : "Yeni Proje Ekle"}
      </h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
        <input
          type="text"
          placeholder="Başlık"
          value={newProject.title}
          onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
        />
        <input
          type="text"
          placeholder="Açıklama"
          value={newProject.description}
          onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
        />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
        <input
          type="text"
          placeholder="Resim URL"
          value={newProject.imageUrl}
          onChange={(e) => setNewProject({ ...newProject, imageUrl: e.target.value })}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
        />
        <input
          type="text"
          placeholder="Proje URL"
          value={newProject.projectUrl}
          onChange={(e) => setNewProject({ ...newProject, projectUrl: e.target.value })}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
        />
      </div>
      <div className="flex justify-end mb-8">
        {editingProject ? (
          <div className="space-x-3">
            <button
              onClick={() => {
                setEditingProject(null);
                setNewProject({
                  title: "",
                  description: "",
                  imageUrl: "",
                  projectUrl: "",
                });
              }}
              className="px-5 py-2 bg-gray-700 text-white rounded-full font-medium hover:bg-gray-600 transition-all duration-300"
            >
              İptal
            </button>
            <button
              onClick={updateProject}
              className="px-5 py-2 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 transition-all duration-300"
            >
              Güncelle
            </button>
          </div>
        ) : (
          <button
            onClick={addProject}
            className="px-5 py-2 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 transition-all duration-300"
          >
            Ekle
          </button>
        )}
      </div>

      <div className="mt-10">
        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 mb-6">Mevcut Projeler</h3>
        <div className="space-y-4">
          {projects.map((project) => (
            <div key={project.id} className="bg-gray-800/70 p-5 rounded-xl shadow-lg border border-indigo-500/10 hover:border-indigo-500/30 transition-all duration-300">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-lg font-bold text-indigo-400">{project.title}</h4>
                  <p className="text-gray-300 mt-2">{project.description}</p>
                  <a
                    href={project.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-indigo-400 hover:text-indigo-300 transition inline-block mt-2"
                  >
                    Projeyi Görüntüle
                  </a>
                </div>
                <div className="space-x-2">
                  <button
                    onClick={() => handleEdit(project)}
                    className="bg-indigo-600 text-white px-3 py-1 rounded-md hover:bg-indigo-700 transition-all duration-300"
                  >
                    Düzenle
                  </button>
                  <button
                    onClick={() => deleteProject(project.id)}
                    className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 transition-all duration-300"
                  >
                    Sil
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {error && <div className="text-red-400 p-3 bg-red-900/30 rounded-lg mb-4">{error}</div>}
    </div>
  );
};

export default ProjectComponent;