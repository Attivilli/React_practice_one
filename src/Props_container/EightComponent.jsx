import React from 'react'

const EightComponent = (props) => {
const {model,year,dealer,color}=props.My_car_data;    
  return (
    <div id="container">
        <div>{model}</div>
        <div>{year}</div>
        <div>{dealer}</div>
        <div>{color}</div>
    </div>
  )
}

export default EightComponent