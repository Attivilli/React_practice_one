import React from 'react'
import {useState} from 'react'
import {useEffect} from 'react'
const StateManagement = () => {
  const[city,setCity]=useState("Hyderabad");
  useEffect(()=>{
  if (city==="Goa"){  
  setCity("Delhi");
  console.log({city});
  }
  else{
    setCity("Banglore");
    console.log({city});
  }
},[]);
  return (
    <h1>I Live in {city}</h1>
  );
}


export default StateManagement