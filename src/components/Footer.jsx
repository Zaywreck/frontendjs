import { Mail, Github, Linkedin, Instagram } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/AuthContext";

const Footer = () => {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  const handleAuthClick = () => {
    if (isAuthenticated) {
      logout();
      navigate("/");
    } else {
      navigate("/login");
    }
  };

  return (
    <footer className="bg-gradient-to-r from-gray-900 to-indigo-950 text-white py-8">
      <div className="max-w-7xl mx-auto text-center">
        {/* Sosyal Medya ve Giriş Yap */}
        <div className="flex justify-center items-center space-x-6 mb-6">
          <a
            href="https://github.com/Zaywreck"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-gray-800 hover:bg-indigo-600 transition-all duration-300"
          >
            <Github className="w-6 h-6" />
          </a>
          <a
            href="https://www.linkedin.com/in/mertgulle/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-gray-800 hover:bg-indigo-600 transition-all duration-300"
          >
            <Linkedin className="w-6 h-6" />
          </a>
          <a
            href="https://www.instagram.com/mert.gl58"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full bg-gray-800 hover:bg-indigo-600 transition-all duration-300"
          >
            <Instagram className="w-6 h-6" />
          </a>
          <span
            onClick={handleAuthClick}
            className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-all duration-300 cursor-pointer"
          >
            {isAuthenticated ? "Çıkış Yap" : "Giriş Yap"}
          </span>
        </div>

        {/* İletişim ve CV */}
        <div className="flex justify-center space-x-6 text-sm mb-6">
          <a
            href="mailto:mgulle35@gmail.com"
            className="flex items-center px-4 py-2 bg-gray-800 rounded-full hover:bg-indigo-600 transition-all duration-300"
          >
            <Mail className="w-5 h-5 mr-2" />
            <span>mgulle35@gmail.com</span>
          </a>
          <a
            href="pdf/version_1.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center px-4 py-2 bg-gray-800 rounded-full hover:bg-indigo-600 transition-all duration-300"
          >
            <span>CV (PDF)</span>
          </a>
        </div>

        {/* Telif */}
        <p className="text-sm text-gray-400">© 2025 Mert Gülle - Tüm Hakları Saklıdır.</p>
      </div>
    </footer>
  );
};

export default Footer;