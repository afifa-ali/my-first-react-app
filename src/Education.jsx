import { useState } from "react";

export default function Education() {
  const [edu, setEdu] = useState({
    school: "",
    title: "",
    date: "",
  });
  const [isEditing, setIsEditing] = useState(true);

  function handleChange(e) {
    const { name, value } = e.target;
    setEdu(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setIsEditing(false);
  }

  function handleEdit() {
    setIsEditing(true);
  }

  return (
    <div className="section">
      <h2>Education</h2>
      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input
            name="school"
            value={edu.school}
            onChange={handleChange}
            placeholder="School Name"
          />
          <input
            name="title"
            value={edu.title}
            onChange={handleChange}
            placeholder="Title of Study"
          />
          <input
            name="date"
            value={edu.date}
            onChange={handleChange}
            placeholder="Date of Study"
          />
          <button type="submit">Submit</button>
        </form>
      ) : (
        <div>
          <p><strong>School:</strong> {edu.school}</p>
          <p><strong>Title:</strong> {edu.title}</p>
          <p><strong>Date:</strong> {edu.date}</p>
          <button onClick={handleEdit}>Edit</button>
        </div>
      )}
    </div>
  );
}
