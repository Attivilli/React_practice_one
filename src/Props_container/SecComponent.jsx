import React from 'react'

const SecComponent = (props) => {
  console.log(props);
  return (
    <div>{props.name}</div>
  )
}

export default SecComponent;