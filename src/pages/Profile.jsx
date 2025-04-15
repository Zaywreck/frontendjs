// Profile.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../lib/AuthContext";
import { getUserProfile, updateUserProfile } from "../lib/api";

const Profile = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  
  const [name, setName] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [isEditing, setIsEditing] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
    } else if (user) {
      setName(user.name || "");
    }
  }, [isAuthenticated, navigate, user]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    // Validate form if changing password
    if (newPassword) {
      if (newPassword !== confirmPassword) {
        setMessage({ text: "Yeni şifreler eşleşmiyor", type: "error" });
        return;
      }

      if (newPassword.length < 6) {
        setMessage({ text: "Şifre en az 6 karakter olmalıdır", type: "error" });
        return;
      }

      if (!currentPassword) {
        setMessage({ text: "Mevcut şifrenizi girmelisiniz", type: "error" });
        return;
      }
    }

    setIsLoading(true);

    try {
      // Prepare update data
      const updateData = { name };
      if (newPassword && currentPassword) {
        updateData.currentPassword = currentPassword;
        updateData.newPassword = newPassword;
      }

      const response = await updateUserProfile(updateData);
      
      setMessage({ 
        text: "Profil başarıyla güncellendi", 
        type: "success" 
      });
      setIsEditing(false);
      
      // Clear password fields
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      console.error("Profile update error:", error);
      setMessage({ 
        text: error.response?.data?.message || "Profil güncellenirken bir hata oluştu", 
        type: "error" 
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-indigo-950 to-black">
        <div className="bg-gray-800 p-8 rounded-lg shadow-xl border border-indigo-500/30">
          <p className="text-center text-gray-300">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-indigo-950 to-black py-12">
      <div className="max-w-3xl mx-auto px-4">
        <div className="bg-gray-800 rounded-lg shadow-xl overflow-hidden border border-indigo-500/30">
          <div className="p-6 bg-gradient-to-r from-indigo-800 to-purple-800 text-white flex justify-between items-center">
            <h1 className="text-2xl font-bold">Kullanıcı Profili</h1>
            <button
              onClick={handleLogout}
              className="bg-gray-900 text-indigo-300 px-4 py-2 rounded hover:bg-gray-800 transition border border-indigo-500/50"
            >
              Çıkış Yap
            </button>
          </div>

          <div className="p-6 text-gray-300">
            {message.text && (
              <div 
                className={`p-4 mb-6 rounded ${
                  message.type === "success" ? "bg-green-900/50 text-green-300 border border-green-500/50" : "bg-red-900/50 text-red-300 border border-red-500/50"
                }`}
              >
                {message.text}
              </div>
            )}

            {!isEditing ? (
              <div className="mb-6">
                <div className="mb-4">
                  <h2 className="text-lg font-semibold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-600">Profil Bilgileri</h2>
                  <div className="bg-gray-900/50 p-4 rounded border border-indigo-500/30">
                    <p><span className="font-medium text-indigo-300">Ad Soyad:</span> {user.name}</p>
                    <p><span className="font-medium text-indigo-300">E-posta:</span> {user.email}</p>
                    <p><span className="font-medium text-indigo-300">Hesap Oluşturma:</span> {new Date(user.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
                >
                  Profili Düzenle
                </button>
              </div>
            ) : (
              <form onSubmit={handleUpdateProfile}>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2 text-gray-300">Ad Soyad</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
                    disabled={isLoading}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2 text-gray-300">E-posta</label>
                  <input
                    type="email"
                    value={user.email}
                    className="w-full px-4 py-2 border border-gray-600 rounded-lg bg-gray-800 text-gray-400"
                    disabled
                  />
                  <p className="text-sm text-gray-500 mt-1">E-posta adresi değiştirilemez</p>
                </div>

                <div className="border-t border-gray-700 my-6 pt-6">
                  <h3 className="text-lg font-medium mb-4 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-600">Şifre Değiştir (İsteğe Bağlı)</h3>
                  
                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2 text-gray-300">Mevcut Şifre</label>
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
                      disabled={isLoading}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2 text-gray-300">Yeni Şifre</label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
                      disabled={isLoading}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2 text-gray-300">Yeni Şifre Tekrar</label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
                      disabled={isLoading}
                    />
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button
                    type="submit"
                    className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 transition"
                    disabled={isLoading}
                  >
                    {isLoading ? "Kaydediliyor..." : "Kaydet"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      setCurrentPassword("");
                      setNewPassword("");
                      setConfirmPassword("");
                    }}
                    className="bg-gray-700 text-gray-300 px-4 py-2 rounded hover:bg-gray-600 transition border border-gray-600"
                    disabled={isLoading}
                  >
                    İptal
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
