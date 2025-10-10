import React from 'react'
import { useState,useEffect } from 'react'
import {useParams} from 'react-router-dom'
import './EditStudent.css';


const EditStudent = () => {
const [name,setName] = useState("")
const [age,setAge] = useState("")
const {id} = useParams();
console.log(id);
useEffect(()=>{
try{

}catch(error){

}
},[id])
const handleUpdate = ()=>{};



  return (
    <div>
      <h1>Editstudent</h1>
      <form onSubmit={handleUpdate}>
        <input
        type="text"
        plceholder="Name"
        value={name}
        onChange={(e)=>{setName(e.target.value)}}
        />
        <lable>Age</lable>
        <input
        type="number"
        plceholder="Age"
        value={age}
         onChange={(e)=>{setAge(e.target.value)}}
        />
        <button type="submit">Update Student</button>

      </form>
    </div>
  )
}

export default EditStudent;
