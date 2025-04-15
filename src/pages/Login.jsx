// Login.jsx
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../lib/AuthContext";

const Login = () => {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loginType, setLoginType] = useState("user"); // Default to user login
  const { email, setEmail, password, setPassword, userLogin, adminLogin, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      if (loginType === "admin") {
        navigate("/admin");
      } else {
        navigate("/blog");
      }
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      // Use the appropriate login function based on login type
      const loginFunction = loginType === "admin" ? adminLogin : userLogin;
      const result = await loginFunction(email, password);

      if (result.success) {
        // Redirect based on login type, not user role
        if (loginType === "admin") {
          navigate("/admin"); // Admin login tab selected - go to admin panel
        } else {
          navigate("/blog"); // User login tab selected - go to blog page
        }
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError("Giriş sırasında bir hata oluştu. Lütfen tekrar deneyin.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const toggleLoginType = () => {
    setLoginType(loginType === "user" ? "admin" : "user");
    setError(""); // Clear any previous errors when switching login type
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-indigo-950 to-black">
      <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-96 border border-indigo-500/30">
        <h2 className="text-2xl font-bold text-center mb-6 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-600">
          {loginType === "admin" ? "Admin Giriş" : "Kullanıcı Giriş"}
        </h2>
        {error && <p className="text-red-400 text-center mb-4 bg-red-900/30 py-2 rounded">{error}</p>}
        
        <div className="flex justify-center mb-6">
          <div className="bg-gray-700 p-1 rounded-lg flex">
            <button
              onClick={() => setLoginType("user")}
              className={`px-4 py-2 rounded-md transition ${loginType === "user" ? "bg-indigo-600 text-white" : "text-gray-300 hover:bg-gray-600"}`}
            >
              Kullanıcı
            </button>
            <button
              onClick={() => setLoginType("admin")}
              className={`px-4 py-2 rounded-md transition ${loginType === "admin" ? "bg-indigo-600 text-white" : "text-gray-300 hover:bg-gray-600"}`}
            >
              Admin
            </button>
          </div>
        </div>
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2 text-gray-300">E-posta</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
              placeholder="admin@example.com"
              required
              disabled={isLoading}
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2 text-gray-300">Şifre</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
              placeholder="********"
              required
              disabled={isLoading}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition mb-4"
            disabled={isLoading}
          >
            {isLoading ? "Giriş Yapılıyor..." : "Giriş Yap"}
          </button>
          
          <p className="text-center text-sm text-gray-400">
            Hesabınız yok mu? <Link to="/register" className="text-indigo-400 hover:text-indigo-300 hover:underline">Kayıt Ol</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
