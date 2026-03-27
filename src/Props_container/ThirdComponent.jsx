import React from 'react'

const ThirdComponent = (props) => {
  console.log(props);
  return (
    <div>{props.name}</div>
  )
}

export default ThirdComponent;