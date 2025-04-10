import { useState, useEffect } from "react";
import useAdminStore from "../store/useAdminStore";

const Home = () => {
  const [tab, setTab] = useState("projects");
  const { projects, education, experiences, fetchProjects, fetchEducation, fetchExperiences } = useAdminStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      await Promise.all([fetchProjects(), fetchEducation(), fetchExperiences()]);
      setLoading(false);
    };
    fetchData();
  }, [fetchProjects, fetchEducation, fetchExperiences]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-indigo-900">
        <p className="text-2xl text-white animate-pulse">Yükleniyor...</p>
      </div>
    );
  }

  const safeProjects = projects || [];
  const safeEducation = education || [];
  const safeExperience = experiences || [];

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-900 via-indigo-950 to-black text-white">
      <div className="flex-1 max-w-7xl mx-auto p-6">
        {/* Header Section */}
        <div className="text-center mb-16 pt-12">
          <div className="relative inline-block">
            <img
              src="/ass.jpg"
              alt="Profile"
              className="w-40 h-40 rounded-full mx-auto mb-6 object-cover border-4 border-indigo-500 shadow-lg transform hover:scale-105 transition duration-300"
            />
            <div className="absolute inset-0 rounded-full bg-indigo-500 opacity-20 blur-xl"></div>
          </div>
          <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-600">
            Mert Gülle
          </h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto mt-4 leading-relaxed">
            Yazılım Mühendisliği son sınıf öğrencisiyim ve yapay zeka ile sağlık alanında projeler geliştirmekten büyük keyif alıyorum. Teknofest’te finale kalan projelerimle dikkat çektim. Full-stack geliştirme yapıyorum ama backend ve AI’da uzmanım. Ayrıca "Yazılım ve İnovasyon Topluluğu"nun başkanıyım.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12 space-x-4">
          {["projects", "education", "experience"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-8 py-3 text-lg font-semibold rounded-full transition-all duration-300 transform ${tab === t
                  ? "bg-indigo-600 text-white shadow-lg scale-105"
                  : "bg-gray-800 text-gray-300 hover:bg-indigo-700 hover:text-white"
                }`}
            >
              {t === "projects" ? "Projeler" : t === "education" ? "Eğitim" : "Deneyimler"}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid gap-8">
          {tab === "projects" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {safeProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-indigo-500/20"
                >
                  <h3 className="text-2xl font-bold text-indigo-400 mb-3">{project.title}</h3>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  {project.projectUrl && (
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition duration-300"
                    >
                      Projeye Git
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}

          {tab === "education" && (
            <div className="space-y-6">
              {safeEducation.map((edu) => (
                <div
                  key={edu.id}
                  className="bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-indigo-500/20"
                >
                  <h3 className="text-2xl font-bold text-indigo-400 mb-2">{edu.school}</h3>
                  <p className="text-gray-300 text-lg mb-2">{edu.degree}</p>
                  <p className="text-gray-400">{edu.description}</p>
                  <p className="text-gray-500 text-sm mt-2">
                    {edu.start_date} - {edu.end_date}
                  </p>
                </div>
              ))}
            </div>
          )}

          {tab === "experience" && (
            <div className="space-y-6">
              {safeExperience.length === 0 ? (
                <p className="text-xl text-center text-gray-400">Henüz deneyim yok.</p>
              ) : (
                safeExperience.map((exp) => (
                  <div
                    key={exp.id}
                    className="bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-indigo-500/20"
                  >
                    <h3 className="text-2xl font-bold text-indigo-400 mb-2">
                      {exp.title} - {exp.company}
                    </h3>
                    <p className="text-gray-300 mb-2">{exp.description}</p>
                    <p className="text-gray-500 text-sm">
                      {exp.start_date} - {exp.end_date}
                    </p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;