import { Link } from "react-router-dom";
import { motion } from "framer-motion"; // Animasyon için framer-motion ekledim
import { useAuth } from "../lib/AuthContext";
import { User, LogIn, Settings } from "lucide-react";

const Header = () => {
    const { isAuthenticated, user } = useAuth();
    return (
        <header className="bg-gradient-to-r from-gray-900 to-indigo-950 text-white py-4 shadow-lg sticky top-0 z-50">
            <div className="max-w-7xl mx-auto flex justify-between items-center px-6 relative">
                {/* Sol - Başlık */}
                <Link to="/" className="flex items-center">
                    <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-600 hover:scale-105 transition duration-300">
                        Mert Gülle
                    </h1>
                </Link>


                <div className="absolute left-0 right-0 mx-auto pointer-events-none hidden md:block" style={{ width: "fit-content" }}>
                    <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <span className="text-3xl text-indigo-400">✦</span>
                    </motion.div>
                </div>

                {/* Sağ - Butonlar */}
                <div className="flex space-x-4 items-center">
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
                    
                    {/* Admin Control Panel Button - Only visible for admin users */}
                    {isAuthenticated && user?.role === 'admin' && (
                        <Link
                            to="/admin"
                            className="flex items-center px-4 py-2 bg-purple-700 text-white rounded-full hover:bg-purple-800 transition-all duration-300 group"
                        >
                            <Settings className="w-5 h-5 mr-2" />
                            <span className="hidden sm:inline">Kontrol Paneli</span>
                        </Link>
                    )}
                    
                    {/* Profile Button - Shows different content based on authentication status */}
                    {isAuthenticated ? (
                        <Link
                            to="/profile"
                            className="flex items-center px-4 py-2 bg-indigo-700 text-white rounded-full hover:bg-indigo-800 transition-all duration-300 group"
                        >
                            <User className="w-5 h-5 mr-2" />
                            <span className="hidden sm:inline">{user?.name || 'Profil'}</span>
                            <span className="ml-2 px-2 py-1 bg-indigo-900 rounded-full text-xs">
                                {user?.role === 'admin' ? 'Admin' : 'Kullanıcı'}
                            </span>
                        </Link>
                    ) : (
                        <Link
                            to="/login"
                            className="flex items-center px-4 py-2 bg-gray-700 text-white rounded-full hover:bg-gray-600 transition-all duration-300"
                        >
                            <LogIn className="w-5 h-5 mr-2" />
                            <span className="hidden sm:inline">Giriş Yap</span>
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;