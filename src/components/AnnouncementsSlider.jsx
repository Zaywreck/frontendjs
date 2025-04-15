import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const AnnouncementsSlider = ({ blogs, experiences, education, projects }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    // Create announcements from the latest content
    const newAnnouncements = [];
    
    // Helper function to sort by date (newest first)
    const sortByDate = (items, dateField) => {
      return [...items].sort((a, b) => {
        // Handle missing dates by putting them at the end
        if (!a[dateField]) return 1;
        if (!b[dateField]) return -1;
        return new Date(b[dateField]) - new Date(a[dateField]);
      });
    };
    
    // Add latest blog if available
    if (blogs && blogs.length > 0) {
      // Sort blogs by date (newest first)
      const sortedBlogs = sortByDate(blogs, 'date');
      const latestBlog = sortedBlogs[0];
      newAnnouncements.push({
        id: `blog-${latestBlog.id}`,
        title: latestBlog.title,
        description: latestBlog.content.length > 80 
          ? latestBlog.content.substring(0, 80) + "..." 
          : latestBlog.content,
        date: latestBlog.date,
        type: "blog",
        link: `/blog/${latestBlog.id}`
      });
    }
    
    // Add latest experience if available
    if (experiences && experiences.length > 0) {
      // Sort experiences by start_date (newest first)
      const sortedExperiences = sortByDate(experiences, 'start_date');
      const latestExperience = sortedExperiences[0];
      newAnnouncements.push({
        id: `experience-${latestExperience.id}`,
        title: `${latestExperience.title} - ${latestExperience.company}`,
        description: latestExperience.description.length > 80 
          ? latestExperience.description.substring(0, 80) + "..." 
          : latestExperience.description,
        date: latestExperience.start_date,
        type: "experience",
        link: null
      });
    }
    
    // Add latest education if available
    if (education && education.length > 0) {
      // Sort education by start_date (newest first)
      const sortedEducation = sortByDate(education, 'start_date');
      const latestEducation = sortedEducation[0];
      newAnnouncements.push({
        id: `education-${latestEducation.id}`,
        title: `${latestEducation.school} - ${latestEducation.degree}`,
        description: latestEducation.description.length > 80 
          ? latestEducation.description.substring(0, 80) + "..." 
          : latestEducation.description,
        date: latestEducation.start_date,
        type: "education",
        link: null
      });
    }
    
    // Add latest project if available
    if (projects && projects.length > 0) {
      // For projects, we don't have a reliable date field, so just take the first one
      const latestProject = projects[0];
      newAnnouncements.push({
        id: `project-${latestProject.id}`,
        title: latestProject.title,
        description: latestProject.description.length > 80 
          ? latestProject.description.substring(0, 80) + "..." 
          : latestProject.description,
        date: null,
        type: "project",
        link: latestProject.projectUrl || null
      });
    }
    
    setAnnouncements(newAnnouncements);
  }, [blogs, experiences, education, projects]);

  const intervalRef = useRef(null);

  // Start auto-rotation
  useEffect(() => {
    // Auto-rotate slides every 6 seconds
    if (announcements.length > 1) {
      intervalRef.current = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % announcements.length);
      }, 6000);
    }
    
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [announcements.length]);

  if (announcements.length === 0) {
    return null;
  }

  const getTypeLabel = (type) => {
    switch (type) {
      case "blog": return "Blog";
      case "experience": return "Deneyim";
      case "education": return "Eğitim";
      case "project": return "Proje";
      default: return "";
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "blog": return "from-purple-500 to-indigo-500";
      case "experience": return "from-blue-500 to-cyan-500";
      case "education": return "from-green-500 to-teal-500";
      case "project": return "from-orange-500 to-red-500";
      default: return "from-gray-500 to-gray-700";
    }
  };

  return (
    <div className="w-full py-6 mb-8">
      <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-600">
        Son Güncellemeler
      </h2>
      
      <div className="relative h-48 sm:h-52 overflow-hidden rounded-xl">
        {announcements.map((announcement, index) => (
          <div
            key={announcement.id}
            className={`absolute inset-0 bg-gray-800/70 p-5 rounded-xl shadow-lg border border-indigo-500/20 transition-all duration-500 ease-in-out ${
              currentSlide === index 
                ? 'opacity-100 translate-x-0' 
                : 'opacity-0 translate-x-full pointer-events-none'
            }`}
          >
            <div className="flex flex-col h-full">
              <div className="flex justify-between items-start mb-1">
                <span className={`text-xs font-semibold px-2 py-1 rounded-full bg-gradient-to-r ${getTypeColor(announcement.type)} text-white`}>
                  {getTypeLabel(announcement.type)}
                </span>
                {announcement.date && (
                  <span className="text-xs text-gray-400">{announcement.date}</span>
                )}
              </div>
              
              <h3 className="text-lg font-bold text-indigo-400 mb-1">{announcement.title}</h3>
              <p className="text-sm text-gray-300 flex-grow">{announcement.description}</p>
              
              <div className="mt-2 flex justify-between items-center">
                {announcement.link ? (
                  announcement.type === "blog" ? (
                    <Link 
                      to={announcement.link} 
                      className="text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      Devamını Oku →
                    </Link>
                  ) : (
                    <a 
                      href={announcement.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      Projeyi Görüntüle →
                    </a>
                  )
                ) : (
                  <div></div>
                )}
                
                <div className="flex space-x-2">
                  {announcements.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        // Reset the interval when manually changing slides
                        if (intervalRef.current) {
                          clearInterval(intervalRef.current);
                          intervalRef.current = setInterval(() => {
                            setCurrentSlide(prev => (prev + 1) % announcements.length);
                          }, 6000);
                        }
                        setCurrentSlide(i);
                      }}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        currentSlide === i 
                          ? "bg-indigo-500" 
                          : "bg-gray-600 hover:bg-gray-500"
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementsSlider;
