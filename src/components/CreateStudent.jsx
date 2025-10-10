import React, { useState } from 'react';

const CreateStudent = () => {
  const [name,setName] = useState("");
  const[age,setAge] = useState("");
  const handlesubmit = (e) =>{
    e.preventDefault();
console.log("name",name);
console.log("age",age);
fetch("http://localhost:3000/api/student",{
  method:"POST",
  headers:{"Content-Type":"application/json"},
  body:JSON.stringify({ name, age }),
});
  }
  return (
    <div>
      <h1>CreateStudents</h1>
      <form onSubmit={handlesubmit}>
        <div>
        <lable>Name</lable>
        <input
        type = "text"
        placeholder = "Enter student Name"
        value = {name}
        onChange={(e)=>{setName(e.target.value)}}
        />
        </div>

        <div>
        <lable>Age</lable>
        <input
        type = "Number"
        placeholder = "Enter student Age"
        value = {age}
        onChange={(e)=>{setAge(e.target.value)}}

        />
        </div>
        <div>
        <button type = "submit>">submit</button>
        </div>
        

      </form>
    </div>
  )
}

export default CreateStudent;
