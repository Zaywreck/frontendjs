import { Link } from "react-router-dom";
import { motion } from "framer-motion"; // Animasyon için framer-motion ekledim

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-gray-900 to-indigo-950 text-white py-4 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
        {/* Sol - Başlık */}
        <Link to="/" className="flex items-center">
          <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-600 hover:scale-105 transition duration-300">
            Mert Gülle
          </h1>
        </Link>

        {/* Orta - Animasyonlu Çizgi veya Logo */}
        <motion.div
          className="hidden md:flex flex-1 justify-center items-center"
          initial={{ width: 0 }}
          animate={{ width: "50%" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          <div className="h-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full relative">
            <motion.div
              className="absolute inset-0 bg-white opacity-20 rounded-full"
              animate={{ scaleX: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          </div>
        </motion.div>

        {/* Sağ - Butonlar */}
        <div className="flex space-x-4">
          <Link
            to="/"
            className="px-6 py-2 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Portfolyo
          </Link>
          <Link
            to="/blog"
            className="px-6 py-2 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Blog
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;