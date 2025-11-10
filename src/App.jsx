
import React, { useState } from 'react';
import download from './assets/download.png';

export default function App() {
  const [profiles, setProfiles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    nationality: '',
    age: '',
    address: '',
    image: download,
  });
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setFormData({ ...formData, image: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const handleCreate = () => {
    const { name, email, nationality, age, address } = formData;
    if (!name || !email || !nationality || !age || !address) {
      alert('Please fill All The Fields');
      return;
    }
    if (editIndex !== null) {
      const updated = [...profiles];
      updated[editIndex] = formData;
      setProfiles(updated);
      setEditIndex(null);
    } else {
      setProfiles([...profiles, formData]);
    }
    setFormData({
      name: '',
      email: '',
      nationality: '',
      age: '',
      address: '',
      image: download,
    });
    setShowForm(false);
  };

  const handleDelete = (index) => {
    setProfiles(profiles.filter((_, i) => i !== index));
  };

  const handleUpdate = (index) => {
    setFormData(profiles[index]);
    setEditIndex(index);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Profile Creation App</h1>
      {!showForm && (
        <div className="flex justify-center">
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-6 py-3 rounded-xl shadow hover:bg-blue-700"
          >
            Create Profile
          </button>
        </div>
      )}

      {showForm && (
        <div className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow mt-6">
          <div className="flex flex-col items-center mb-4">
            <label htmlFor="imageUpload">
              <img
                src={formData.image}
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover cursor-pointer border-4 border-blue-300"
              />
            </label>
            <input
              id="imageUpload"
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>
          <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Name" className="w-full p-2 mb-2 border rounded" />
          <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email ID" className="w-full p-2 mb-2 border rounded" />
          <input type="text" name="nationality" value={formData.nationality} onChange={handleChange} placeholder="Nationality" className="w-full p-2 mb-2 border rounded" />
          <input type="number" name="age" value={formData.age} onChange={handleChange} placeholder="Age" className="w-full p-2 mb-2 border rounded" />
          <input type="text" name="address" value={formData.address} onChange={handleChange} placeholder="Address" className="w-full p-2 mb-4 border rounded" />

          <div className="flex justify-between">
            <button onClick={handleCreate} className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
              {editIndex !== null ? 'Update' : 'Create'}
            </button>
            <button onClick={() => setShowForm(false)} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
              Cancel
            </button>
          </div>
        </div>
      )}

      {profiles.length > 0 && (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
          {profiles.map((profile, index) => (
            <div key={index} className="bg-white rounded-2xl shadow p-4 flex flex-col items-center">
              <img src={profile.image} alt={profile.name} className="w-24 h-24 rounded-full object-cover mb-3 border-2 border-blue-400" />
              <h2 className="font-bold text-lg">{profile.name}</h2>
              <p className="text-sm text-gray-600">{profile.email}</p>
              <p className="text-sm text-gray-600">{profile.nationality}</p>
              <p className="text-sm text-gray-600">Age: {profile.age}</p>
              <p className="text-sm text-gray-600 mb-3">{profile.address}</p>
              <div className="flex gap-2">
                <button onClick={() => handleUpdate(index)} className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">Update</button>
                <button onClick={() => handleDelete(index)} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
