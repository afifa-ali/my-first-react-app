import { useState } from "react";


export default function Experience() {
  const [exp, setExp] = useState({
    company: "",
    position: "",
    responsibilities: "",
    from: "",
    until: "",
  });
  const [isEditing, setIsEditing] = useState(true);

  function handleChange(e) {
    const { name, value } = e.target;
    setExp(prev => ({ ...prev, [name]: value }));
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
      <h2>Experience</h2>
      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input name="company" value={exp.company} onChange={handleChange} placeholder="Company Name" />
          <input name="position" value={exp.position} onChange={handleChange} placeholder="Position Title" />
          <input name="responsibilities" value={exp.responsibilities} onChange={handleChange} placeholder="Main Responsibilities" />
          <input name="from" value={exp.from} onChange={handleChange} placeholder="From" />
          <input name="until" value={exp.until} onChange={handleChange} placeholder="Until" />
          <button type="submit">Submit</button>
        </form>
      ) : (
        <div>
          <p><strong>Company:</strong> {exp.company}</p>
          <p><strong>Position:</strong> {exp.position}</p>
          <p><strong>Responsibilities:</strong> {exp.responsibilities}</p>
          <p><strong>From:</strong> {exp.from}</p>
          <p><strong>Until:</strong> {exp.until}</p>
          <button onClick={handleEdit}>Edit</button>
        </div>
      )}
    </div>
  );
}
