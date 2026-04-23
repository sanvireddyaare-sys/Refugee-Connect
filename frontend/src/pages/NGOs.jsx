import React, { useState, useEffect } from "react";
import "../pages/NGOs.css"
export default function NGOs() {
  const [ngos, setNgos] = useState([]);

  useEffect(() => {
    fetch("/api/ngos")
      .then(res => res.json())
      .then(data => setNgos(data))
      .catch(err => console.error(err));
  }, []);

  const handleAddNGO = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newNGO = { name: formData.get("name"), address: formData.get("address") };

    fetch("/api/ngos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newNGO),
    })
      .then(res => res.json())
      .then(data => setNgos(prev => [...prev, data]))
      .catch(err => console.error(err));
  };

  return (
    <div className="pt-24 px-6 bg-gray-100 min-h-screen ngo-container">
      <h1 className="text-2xl font-bold mb-4">NGO Details</h1>

      <form onSubmit={handleAddNGO} className="mb-6 flex gap-4">
        <input name="name" placeholder="NGO Name" className="p-2 border rounded" required />
        <input name="address" placeholder="Address" className="p-2 border rounded" required />
        <button className="bg-orange-500 text-white px-4 py-2 rounded ngobtn">Add NGO</button>
      </form>

      {/* <table className="min-w-full bg-white shadow rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 text-left">Name</th>
            <th className="p-2 text-left">Address</th>
          </tr>
        </thead>
        <tbody>
          {ngos.map((ngo) => (
            <tr key={ngo.id} className="border-b">
              <td className="p-2">{ngo.name}</td>
              <td className="p-2">{ngo.address}</td>
            </tr>
          ))}
        </tbody>
      </table> */}
    </div>
  );
}