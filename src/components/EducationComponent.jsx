import { useState, useEffect } from "react";
import axios from "axios";
import { baseUrlAdmin } from "../lib/constants";

const EducationComponent = ({ education, fetchEducation, deleteEducation }) => {
  const [newEducation, setNewEducation] = useState({
    school: "",
    degree: "",
    field: "",
    start_date: "",
    end_date: "",
    description: "",
  });
  const [error, setError] = useState("");
  const [editingEducation, setEditingEducation] = useState(null);
  const baseUrl = baseUrlAdmin;

  useEffect(() => {
    fetchEducation(); // Fetch education data when component mounts or updates
  }, [fetchEducation]);

  // Add new education
  const addEducation = async () => {
    try {
      await axios.post(baseUrl + "education", newEducation);
      fetchEducation(); // Refresh list
      setNewEducation({
        school: "",
        degree: "",
        field: "",
        start_date: "",
        end_date: "",
        description: "",
      });
      setError(""); // Reset error
    } catch (err) {
      setError("Eğitim eklerken bir hata oluştu.");
      console.log(err);
    }
  };

  // Update education
  const updateEducation = async () => {
    try {
      await axios.put(baseUrl + `education/${editingEducation.id}`, newEducation);
      fetchEducation(); // Refresh list after update
      setEditingEducation(null); // Reset editing state
      setNewEducation({
        school: "",
        degree: "",
        field: "",
        start_date: "",
        end_date: "",
        description: "",
      });
      setError(""); // Reset error
    } catch (err) {
      setError("Eğitim güncellerken bir hata oluştu.");
      console.log(err);
    }
  };

  // Handle edit button click
  const handleEdit = (edu) => {
    setEditingEducation(edu); // Set the education to edit
    setNewEducation({
      school: edu.school,
      degree: edu.degree,
      field: edu.field,
      start_date: edu.start_date,
      end_date: edu.end_date,
      description: edu.description,
    }); // Pre-fill the form with selected education data
  };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 mb-6">
        {editingEducation ? "Eğitimi Güncelle" : "Yeni Eğitim Ekle"}
      </h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
        <input
          type="text"
          placeholder="Okul"
          value={newEducation.school}
          onChange={(e) => setNewEducation({ ...newEducation, school: e.target.value })}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
        />
        <input
          type="text"
          placeholder="Derece"
          value={newEducation.degree}
          onChange={(e) => setNewEducation({ ...newEducation, degree: e.target.value })}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
        />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
        <input
          type="text"
          placeholder="Alan"
          value={newEducation.field}
          onChange={(e) => setNewEducation({ ...newEducation, field: e.target.value })}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
        />
        <input
          type="date"
          value={newEducation.start_date}
          onChange={(e) => setNewEducation({ ...newEducation, start_date: e.target.value })}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
        />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 mb-4">
        <input
          type="date"
          value={newEducation.end_date}
          onChange={(e) => setNewEducation({ ...newEducation, end_date: e.target.value })}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
        />
      </div>
      <textarea
        placeholder="Açıklama"
        value={newEducation.description}
        onChange={(e) => setNewEducation({ ...newEducation, description: e.target.value })}
        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white mb-4"
        rows="4"
      ></textarea>
      
      <div className="flex justify-end">
        {editingEducation ? (
          <div className="space-x-3">
            <button
              onClick={() => {
                setEditingEducation(null);
                setNewEducation({
                  school: "",
                  degree: "",
                  field: "",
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
              onClick={updateEducation}
              className="px-5 py-2 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 transition-all duration-300"
            >
              Güncelle
            </button>
          </div>
        ) : (
          <button
            onClick={addEducation}
            className="px-5 py-2 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-500/20 transition-all duration-300"
          >
            Ekle
          </button>
        )}
      </div>

      <div className="mt-10">
        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500 mb-6">Mevcut Eğitimler</h3>
        <div className="space-y-4">
          {education.map((edu) => (
            <div key={edu.id} className="bg-gray-800/70 p-5 rounded-xl shadow-lg border border-indigo-500/10 hover:border-indigo-500/30 transition-all duration-300">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-lg font-bold text-indigo-400">{edu.school}</h4>
                  <p className="text-white">{edu.degree}</p>
                  <p className="text-gray-300">{edu.field}</p>
                  <p className="text-sm text-gray-400">{edu.start_date} - {edu.end_date}</p>
                  <p className="mt-2 text-gray-300">{edu.description}</p>
                </div>
                <div className="space-x-2">
                  <button
                    onClick={() => handleEdit(edu)}
                    className="bg-indigo-600 text-white px-3 py-1 rounded-md hover:bg-indigo-700 transition-all duration-300"
                  >
                    Düzenle
                  </button>
                  <button
                    onClick={() => deleteEducation(edu.id)}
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

export default EducationComponent;