import React from "react";

function SkillDetails({ formData, setFormData }) {
  const skillsList = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Python",
    "Java",
    "SQL",
  ];

  const SkillChange = (skill) => {
    if (formData.skills.includes(skill)) {
      setFormData({
        ...formData,
        skills: formData.skills.filter((item) => item !== skill),
      });
    } else {
      setFormData({
        ...formData,
        skills: [...formData.skills, skill],
      });
    }
  };

  return (
    <div className="form">
      <h2>Skills Selection</h2>

      
        {skillsList.map((skill) => (
          <label key={skill} className="skill-item">
            <input
              type="checkbox"
              checked={formData.skills.includes(skill)}
              onChange={() => SkillChange(skill)}
            />
            {skill}
          </label>
        ))}
      </div>
    
  );
}

export default SkillDetails;