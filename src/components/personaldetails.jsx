import React from "react";

function PersonalDetails({ formData, setFormData }) {
  return (
    <div>
      <h2>Personal Details</h2>

      <label>Full Name</label>
      <input
        type="text"
        placeholder="Enter Full Name"
        value={formData.name}
        onChange={(e) =>
          setFormData({
            ...formData,
            name: e.target.value,
          })
        }
      />

      <label>Email Address</label>
      <input
        type="email"
        placeholder="Enter Email Address"
        value={formData.email}
        onChange={(e) =>
          setFormData({
            ...formData,
            email: e.target.value,
          })
        }
      />

      <label>Phone Number</label>
      <input
        type="tel"
        placeholder="Enter Phone Number"
        value={formData.phone}
        onChange={(e) =>
          setFormData({
            ...formData,
            phone: e.target.value,
          })
        }
      />
    </div>
  );
}

export default PersonalDetails;