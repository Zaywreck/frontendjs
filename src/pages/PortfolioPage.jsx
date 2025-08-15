import { useState, useEffect } from "react";
import useAdminStore from "../store/useAdminStore";
import AnnouncementsSlider from "../components/AnnouncementsSlider";

const Home = () => {
  const [tab, setTab] = useState("projects");
  const { projects, education, experiences, blogs, fetchProjects, fetchEducation, fetchExperiences, fetchBlogs } = useAdminStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      await Promise.all([fetchProjects(), fetchEducation(), fetchExperiences(), fetchBlogs()]);
      setLoading(false);
    };
    fetchData();
  }, [fetchProjects, fetchEducation, fetchExperiences, fetchBlogs]);

  if (loading) {
    return (
      <div className="min-h-screen min-w-screen items-center justify-center bg-gradient-to-br from-gray-900 to-indigo-900">
        <p className="text-xl text-white animate-pulse">Yükleniyor...</p>
      </div>
    );
  }

  const safeProjects = projects || [];
  const safeEducation = education || [];
  const safeExperience = experiences || [];
  const safeBlogs = blogs || [];

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-900 via-indigo-950 to-black text-white">
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Header Section */}
        <div className="text-center mb-8 pt-8">
          <div className="relative inline-block">
            <img
              src="/profile.jpg"
              alt="Profile"
              className="w-32 h-32 sm:w-40 sm:h-40 rounded-full mx-auto mb-4 object-cover border-4 border-indigo-500 shadow-lg transform hover:scale-105 transition duration-300"
            />
            <div className="absolute inset-0 rounded-full bg-indigo-500 opacity-20 blur-xl"></div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-600">
            Mert Gülle
          </h1>
          <p className="text-base sm:text-lg text-gray-300 max-w-3xl mx-auto mt-3 leading-relaxed">
            Türk Telekom firmasında sabit erişim direktörlüğü altında çzöüm geliştirme uzman yardımcısı olarak çalışıyorum. Güncel olarak ilgilendiğim ve keyif aldığım alanlar Yapay zeka, Network Altyapı teknolojilerinin planlanması ve uygulanması, Web ve Mobil geliştiricilik. Sorularınız için çekinmeden ulaşabilirsiniz.
          </p>
        </div>
        
        {/* Announcements Slider - in its own container with fixed width */}
        <div className="mb-8 bg-gray-800/30 rounded-xl p-4 shadow-lg border border-indigo-500/10 w-full">
          <AnnouncementsSlider 
            blogs={safeBlogs} 
            experiences={safeExperience} 
            education={safeEducation} 
            projects={safeProjects} 
          />
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center mb-8 gap-3 sm:gap-4">
          {["projects", "education", "experience"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 sm:px-8 sm:py-3 text-base sm:text-lg font-semibold rounded-full transition-all duration-300 transform ${
                tab === t
                  ? "bg-indigo-600 text-white shadow-lg scale-105"
                  : "bg-gray-800 text-gray-300 hover:bg-indigo-700 hover:text-white"
              }`}
            >
              {t === "projects" ? "Projeler" : t === "education" ? "Eğitim" : "Deneyimler"}
            </button>
          ))}
        </div>

        {/* Content - independent from announcements */}
        <div className="grid gap-6 w-full">
          {tab === "projects" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {safeProjects.map((project) => (
                <div
                  key={project.id}
                  className="bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-indigo-500/20"
                >
                  <h3 className="text-xl sm:text-2xl font-bold text-indigo-400 mb-2 sm:mb-3">{project.title}</h3>
                  <p className="text-sm sm:text-gray-300 mb-3 sm:mb-4">{project.description}</p>
                  {project.projectUrl && (
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-3 py-1 sm:px-4 sm:py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition duration-300 text-sm sm:text-base"
                    >
                      Projeye Git
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}

          {tab === "education" && (
            <div className="space-y-4 sm:space-y-6">
              {safeEducation.map((edu) => (
                <div
                  key={edu.id}
                  className="bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-indigo-500/20"
                >
                  <h3 className="text-xl sm:text-2xl font-bold text-indigo-400 mb-2">{edu.school}</h3>
                  <p className="text-base sm:text-lg text-gray-300 mb-2">{edu.degree}</p>
                  <p className="text-sm sm:text-gray-400">{edu.description}</p>
                  <p className="text-gray-500 text-xs sm:text-sm mt-2">
                    {edu.start_date} - {edu.end_date}
                  </p>
                </div>
              ))}
            </div>
          )}

          {tab === "experience" && (
            <div className="space-y-4 sm:space-y-6">
              {safeExperience.length === 0 ? (
                <p className="text-lg sm:text-xl text-center text-gray-400">Henüz deneyim yok.</p>
              ) : (
                safeExperience.map((exp) => (
                  <div
                    key={exp.id}
                    className="bg-gray-800 p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-indigo-500/20"
                  >
                    <h3 className="text-xl sm:text-2xl font-bold text-indigo-400 mb-2">
                      {exp.title} - {exp.company}
                    </h3>
                    <p className="text-sm sm:text-gray-300 mb-2">{exp.description}</p>
                    <p className="text-gray-500 text-xs sm:text-sm">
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
