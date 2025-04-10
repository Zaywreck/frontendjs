import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const UnderDevelopment = () => {
  // Yıldız için animasyon varyantları
  const starVariants = {
    animate: {
      rotate: [0, 10, -10, 0],
      scale: [1, 1.2, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-indigo-950 to-black text-white">
      {/* Ana İçerik */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="text-center p-6 max-w-lg"
      >
        {/* Yıldız */}
        <motion.span
          className="text-5xl text-indigo-400 mb-6 inline-block"
          variants={starVariants}
          animate="animate"
        >
          ✦
        </motion.span>

        {/* Başlık */}
        <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-600 mb-4">
          Geliştirme Aşamasında
        </h1>

        {/* Açıklama */}
        <p className="text-lg text-gray-300 mb-8 leading-relaxed">
          Bu sayfa henüz tamamlanmadı. Yakında harika şeyler burada olacak, biraz sabır! Şimdilik ana sayfama göz atabilirsin.
        </p>

        {/* Geri Dön Butonu */}
        <Link
          to="/"
          className="px-8 py-3 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
        >
          Ana Sayfaya Dön
        </Link>
      </motion.div>

      {/* Alt Kısım - Hafif Dekoratif Çizgi */}
      <motion.div
        className="w-1/4 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mt-12"
        initial={{ width: 0 }}
        animate={{ width: "25%" }}
        transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
      />
    </div>
  );
};

export default UnderDevelopment;