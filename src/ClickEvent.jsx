import React from 'react'
import { useState } from 'react'

const ClickEvent = () => {

  const [number, setNumber] = useState(0);

  return (
    <div>
      <h1>{number}</h1>

      <button onClick={() => setNumber(number + 1)}>
        Increment
      </button>

      {number > 1 && (
        <button onClick={() => setNumber(number - 1)}>
          Decrement
        </button>
      )}

    </div>
  )
}

export default ClickEvent