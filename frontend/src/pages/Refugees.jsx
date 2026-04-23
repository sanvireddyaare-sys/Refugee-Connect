import React, { useState, useEffect } from "react";
import "../pages/Refugees.css"

export default function Refugees() {
  const [refugees, setRefugees] = useState([]);
  const [skills, setSkills] = useState([{ skill: "", category: "" }]);
  const [requests, setRequests] = useState([{ request: "", category: "" }]); // changed to array

  useEffect(() => {
    fetch("/api/refugees")
      .then((res) => res.json())
      .then((data) => setRefugees(data))
      .catch((err) => console.error(err));
  }, []);

  // Skills Handlers
  const handleAddSkill = () => {
    setSkills([...skills, { skill: "", category: "" }]);
  };

  const handleSkillChange = (index, field, value) => {
    const updated = [...skills];
    updated[index][field] = value;
    setSkills(updated);
  };

  const handleRemoveSkill = (index) => {
    if (skills.length === 1) return;
    const updated = [...skills];
    updated.splice(index, 1);
    setSkills(updated);
  };

  // Requests Handlers
  const handleAddRequest = () => {
    setRequests([...requests, { request: "", category: "" }]);
  };

  const handleRequestChange = (index, value) => {
    const updated = [...requests];
    updated[index].request = value;
    setRequests(updated);
  };

  const handleRequestCategoryChange = (index, value) => {
    const updated = [...requests];
    updated[index].category = value;
    setRequests(updated);
  };

  const handleRemoveRequest = (index) => {
    if (requests.length === 1) return;
    const updated = [...requests];
    updated.splice(index, 1);
    setRequests(updated);
  };

  const handleAddRefugee = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newRefugee = {
      name: formData.get("name"),
      dob: formData.get("dob"),
      gender: formData.get("gender"),
      country_of_origin: formData.get("country_of_origin"),
      status: formData.get("status"),
      skills: skills,
      requests: requests,
    };

    fetch("/api/refugees", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newRefugee),
    })
      .then((res) => res.json())
      .then((data) => setRefugees((prev) => [...prev, data]))
      .catch((err) => console.error(err));
  };

  const categories = [
    "Education",
    "Healthcare",
    "Legal Aid",
    "Shelter",
    "Food",
    "Skills & Training",
    "Counseling",
    "Community Support",
    "Other"
  ];

  return (
    <div className="pt-24 px-6 bg-gray-100 min-h-screen refugees-container">
      <h1 className="text-2xl font-bold mb-4">Refugees</h1>

      <form onSubmit={handleAddRefugee} className="mb-6 flex flex-wrap gap-4">
        <input name="name" placeholder="Name" className="p-2 border rounded" required />
        <input name="dob" type="date" className="p-2 border rounded" required />
        <input name="country_of_origin" placeholder="Country of Origin" className="p-2 border rounded" required />
        
        <select name="gender" className="p-2 border rounded gender" required>
          <option value="">Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        {/* Skills Section */}
        <div className="w-full">
          <label className="block font-semibold mb-2">Skills</label>
          {skills.map((s, index) => (
            <div key={index} className="skills-row">
              <input
                type="text"
                placeholder="Skill"
                value={s.skill}
                onChange={(e) => handleSkillChange(index, "skill", e.target.value)}
                className="p-2 border rounded flex-1 break-words"
                required
              />
              <select
                value={s.category}
                onChange={(e) => handleSkillChange(index, "category", e.target.value)}
                className="p-2 border rounded"
                required
              >
                <option value="">Category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {index === skills.length - 1 && (
                <button type="button" onClick={handleAddSkill} className="rounded-full plus">+</button>
              )}
              {skills.length > 1 && (
                <button type="button" onClick={() => handleRemoveSkill(index)} className="rounded-full minus">-</button>
              )}
            </div>
          ))}
        </div>

        {/* Requests Section */}
        <div className="w-full requests">
          <label className="block font-semibold mb-2">Requests / Needs</label>
          {requests.map((r, index) => (
            <div key={index} className="requests-row">
              <input
                type="text"
                placeholder="Request"
                value={r.request}
                onChange={(e) => handleRequestChange(index, e.target.value)}
                className="p-2 border rounded flex-1 break-words"
                required
              />
              <select
                value={r.category}
                onChange={(e) => handleRequestCategoryChange(index, e.target.value)}
                className="p-2 border rounded"
                required
              >
                <option value="">Category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              {index === requests.length - 1 && (
                <button type="button" onClick={handleAddRequest} className="rounded-full plus">+</button>
              )}
              {requests.length > 1 && (
                <button type="button" onClick={() => handleRemoveRequest(index)} className="rounded-full minus">-</button>
              )}
            </div>
          ))}
        </div>

        <button className="bg-orange-500 text-white px-4 py-2 rounded refugeesbtn">Submit</button>
      </form>
    </div>
  );
}