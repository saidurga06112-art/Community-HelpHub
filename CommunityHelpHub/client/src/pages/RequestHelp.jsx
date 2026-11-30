
import { useState } from "react";
import "./RequestHelp.css";

function RequestHelp() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    location: "",
    urgency: "Medium"
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch("/api/requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to submit request");
      }

      setMessage("Help request submitted successfully!");

      setFormData({
        title: "",
        category: "",
        description: "",
        location: "",
        urgency: "Medium"
      });
    } catch (error) {
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="request-page">
      <div className="request-header">
        <h1>Request Help</h1>
        <p>Tell your community what support you need.</p>
      </div>

      <form className="request-form" onSubmit={handleSubmit}>
        <label>Request Title</label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Example: Need groceries"
          required
        />

        <label>Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select a category</option>
          <option value="Food">Food</option>
          <option value="Medical">Medical</option>
          <option value="Education">Education</option>
          <option value="Transportation">Transportation</option>
          <option value="Emergency">Emergency</option>
          <option value="Other">Other</option>
        </select>

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Explain what help you need..."
          rows="4"
          required
        />

        <label>Location</label>
        <input
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="Enter your location"
          required
        />

        <label>Urgency</label>
        <select
          name="urgency"
          value={formData.urgency}
          onChange={handleChange}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        {message && <p className="request-message">{message}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit Help Request"}
        </button>
      </form>
    </div>
  );
}

export default RequestHelp;
