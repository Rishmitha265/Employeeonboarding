function reviewsubmit({formData}){

    const submit=()=>{

        localStorage.removeItem("employeeData");
        localStorage.removeItem("currentStep");
    };

    return(

        <div className="form">
          
           <h2>Review&Submit</h2>

           <h3>personal Details</h3>

           <p>
            <strong>
                Name:
            </strong> {formData.name}
           </p>

           <p>
            <strong>
                Email:
            </strong> {formData.email}
           </p>

           <p>
            <strong>
                phone:
            </strong> {formData.phone}
           </p>


           <h3>Edcation Details</h3>
           
            <p>
          <strong>College:
            </strong> {formData.college}
        </p>

        <p>
          <strong>Degree:
            </strong> {formData.degree}
        </p>

        <p>
          <strong>Specialization:
            </strong> {formData.specialization}
        </p>

        <p>
          <strong>CGPA:
            </strong> {formData.cgpa}
        </p>

        <p>
          <strong>Graduation Year:
            </strong> {formData.graduationYear}
        </p>
        
        <h3>Skills</h3>

        <p>{formData.skills.join(", ")}</p>

        </div>
       
    );
}

export default reviewsubmit;