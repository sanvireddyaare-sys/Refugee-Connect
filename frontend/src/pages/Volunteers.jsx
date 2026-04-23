import React, { useState, useEffect } from "react";
import "../pages/Volunteers.css";

export default function Volunteers() {
  const [volunteers, setVolunteers] = useState([]);
  const [skills, setSkills] = useState([{ skill: "", category: "" }]);

  useEffect(() => {
    fetch("/api/volunteers")
      .then((res) => res.json())
      .then((data) => setVolunteers(data))
      .catch((err) => console.error(err));
  }, []);

  const handleAddSkill = () => {
    setSkills([...skills, { skill: "", category: "" }]);
  };

  const handleSkillChange = (index, field, value) => {
    const updated = [...skills];
    updated[index][field] = value;
    setSkills(updated);
  };

  const handleAddVolunteer = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newVolunteer = {
      name: formData.get("name"),
      dob: formData.get("dob"),
      gender: formData.get("gender"),
      status: formData.get("status"),
      skills: skills,
    };

    fetch("/api/volunteers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newVolunteer),
    })
      .then((res) => res.json())
      .then((data) => setVolunteers((prev) => [...prev, data]))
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
    <div className="pt-24 px-6 bg-gray-100 min-h-screen volunteer-container">
      <h1 className="text-2xl font-bold mb-4">Volunteers Registration</h1>

      <form onSubmit={handleAddVolunteer} className="mb-6 flex flex-wrap gap-4">
        <input name="name" placeholder="Name" className="p-2 border rounded" required />
        <input name="dob" placeholder="DOB" type="date" className="p-2 border rounded" required />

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
                <option value="" className="category p-5">Category</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {index === skills.length - 1 && (
                <button
                  type="button"
                  onClick={handleAddSkill}
                  className="rounded-full plus"
                >
                  +
                </button>
              )}
            </div>
          ))}
        </div>

          <select name="gender" className="p-2 border rounded gender" required>
            <option value="">Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        

        <button className="bg-orange-500 text-white px-4 py-2 rounded volunteerbtn">
          Add Volunteer
        </button>
      </form>
    </div>
  );
}