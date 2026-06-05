import React from "react";

function EducationDetails({ formData, setFormData }) {
  return (
    <div className="form">
      <h2>Education Details</h2>

      
        <label>College Name</label>
        <input
          type="text"
          placeholder="Enter College Name"
          value={formData.college}
          onChange={(e) =>
            setFormData({
              ...formData,
              college: e.target.value,
            })
          }
        />
      

      
        <label>Degree</label>
        <input
          type="text"
          placeholder="Enter Degree"
          value={formData.degree}
          onChange={(e) =>
            setFormData({
              ...formData,
              degree: e.target.value,
            })
          }
        />
      

      
        <label>Specialization</label>
        <input
          type="text"
          placeholder="Enter Specialization"
          value={formData.specialization || ""}
          onChange={(e) =>
            setFormData({
              ...formData,
              specialization: e.target.value,
            })
          }
        />
     

      
        <label>CGPA / Percentage</label>
        <input
          type="number"
          placeholder="Enter CGPA"
          value={formData.cgpa || ""}
          onChange={(e) =>
            setFormData({
              ...formData,
              cgpa: e.target.value,
            })
          }
        />
     

      
        <label>Graduation Year</label>
        <input
          type="number"
          placeholder="Enter Graduation Year"
          value={formData.graduationYear || ""}
          onChange={(e) =>
            setFormData({
              ...formData,
              graduationYear: e.target.value,
            })
          }
        />
      </div>
    
  );
}

export default EducationDetails;