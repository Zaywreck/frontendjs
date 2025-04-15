import { useState, useEffect } from "react";
import axios from "axios";
import { baseUrlAdmin } from "../lib/constants";

const ExperienceComponent = ({ experiences, fetchExperiences, deleteExperience }) => {
  const [newItem, setNewItem] = useState({
    title: "",
    company: "",
    start_date: "",
    end_date: "",
    description: "",
  });
  const [error, setError] = useState("");
  const [editingExperience, setEditingExperience] = useState(null);

  useEffect(() => {
    fetchExperiences(); // Fetch the experiences when the component mounts or updates
  }, [fetchExperiences]);

  // Add new experience
  const addExperience = async () => {
    try {
      await axios.post(baseUrlAdmin + "experience", newItem);
      fetchExperiences(); // Refresh list
      setNewItem({
        title: "",
        company: "",
        start_date: "",
        end_date: "",
        description: "",
      });
      setError(""); // Reset error
    } catch (err) {
      setError("Deneyim eklerken bir hata oluştu.");
      console.log(err);
    }
  };

  // Update experience
  const updateExperience = async () => {
    try {
      await axios.put(baseUrlAdmin + `experience/${editingExperience.id}`, newItem);
      fetchExperiences(); // Refresh list after update
      setEditingExperience(null); // Reset the editing state
      setNewItem({
        title: "",
        company: "",
        start_date: "",
        end_date: "",
        description: "",
      });
      setError(""); // Reset error
    } catch (err) {
      setError("Deneyim güncellerken bir hata oluştu.");
      console.log(err);
    }
  };

  // Handle edit button click
  const handleEdit = (exp) => {
    setEditingExperience(exp); // Set the experience to edit
    setNewItem(exp); // Pre-fill the form with the selected experience data
  };

  // Safe experiences mapping
  const safeExperiences = experiences || [];

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 mb-6">{editingExperience ? "Deneyimi Güncelle" : "Yeni Deneyim Ekle"}</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
        <input
          type="text"
          placeholder="Başlık"
          value={newItem.title}
          onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
        />
        <input
          type="text"
          placeholder="Şirket"
          value={newItem.company}
          onChange={(e) => setNewItem({ ...newItem, company: e.target.value })}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
        />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
        <input
          type="date"
          value={newItem.start_date}
          onChange={(e) => setNewItem({ ...newItem, start_date: e.target.value })}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
        />
        <input
          type="date"
          value={newItem.end_date}
          onChange={(e) => setNewItem({ ...newItem, end_date: e.target.value })}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
        />
      </div>
      <textarea
        placeholder="Açıklama"
        value={newItem.description}
        onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white mb-4"
        rows="4"
      />
      <div className="flex justify-end">
        {editingExperience ? (
          <div className="space-x-3">
            <button
              onClick={() => {
                setEditingExperience(null);
                setNewItem({
                  title: "",
                  company: "",
                  start_date: "",
                  end_date: "",
                  description: "",
                });
              }}
              className="px-5 py-2 bg-gray-700 text-white rounded-full font-medium hover:bg-gray-600 transition-all duration-300"
            >
              İptal
            </button>
            <button
              onClick={updateExperience}
              className="px-5 py-2 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 transition-all duration-300"
            >
              Güncelle
            </button>
          </div>
        ) : (
          <button
            onClick={addExperience}
            className="px-5 py-2 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 transition-all duration-300"
          >
            Ekle
          </button>
        )}
      </div>
      <div className="mt-10">
        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 mb-6">Mevcut Deneyimler</h3>
        <div className="space-y-4">
          {safeExperiences.map((exp) => (
            <div key={exp.id} className="bg-gray-800/70 p-5 rounded-xl shadow-lg border border-indigo-500/10 hover:border-indigo-500/30 transition-all duration-300">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-lg font-bold text-indigo-400">{exp.title}</h4>
                  <p className="text-white">{exp.company}</p>
                  <p className="text-sm text-gray-400">
                    {exp.start_date} - {exp.end_date}
                  </p>
                  <p className="mt-2 text-gray-300">{exp.description}</p>
                </div>
                <div className="space-x-2">
                  <button
                    onClick={() => handleEdit(exp)}
                    className="bg-indigo-600 text-white px-3 py-1 rounded-md hover:bg-indigo-700 transition-all duration-300"
                  >
                    Düzenle
                  </button>
                  <button
                    onClick={() => deleteExperience(exp.id)}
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

export default ExperienceComponent;
