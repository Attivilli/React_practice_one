import React from 'react'

const FourComponent = (props) => {
  console.log(props);
  return (
    <div>{props.name}</div>
  )
}

export default FourComponent;
