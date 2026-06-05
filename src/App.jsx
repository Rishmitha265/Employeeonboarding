import { useState } from "react";

import PersonalDetails from "./components/personaldetails";
import EducationDetails from "./components/educationdetails";
import SkillDetails from "./components/skilldetails";
import ReviewSubmit from "./components/reviewsubmit";

import "./App.css";

function App() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",

    college: "",
    degree: "",
    specialization:"",
    cgpa:"",
    graduationYear:"",
    skills: [],
  });

  return (
    <div className="App">
      <h1>Employee Onboarding </h1>


      {step === 1 && (
        <PersonalDetails
          formData={formData}
          setFormData={setFormData}
        />
      )}

      {step === 2 && (
        <EducationDetails
          formData={formData}
          setFormData={setFormData}
        />
      )}

      {step === 3 && (
        <SkillDetails
          formData={formData}
          setFormData={setFormData}
        />
      )}

      {step === 4 && (
        <ReviewSubmit
          formData={formData}
        />
      )}
      
        {step > 1 && (
          <button
            className="prev"
            onClick={() => setStep(step - 1)}
          >
            Previous
          </button>
        )}

        {step < 4 && (
          <button
            className="next"
            onClick={() => setStep(step + 1)}
          >
            Next
          </button>
        )}

        {step === 4 && (
          <button
            className="submit"
            onClick={() =>
              alert("successfully completed the progress")
            }
          >
            Submit
          </button>
        )}
      </div>
   
  );
}

export default App;