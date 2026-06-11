import React from 'react'
import { useState } from 'react'

function Counter() {
 const[score, setScore] = useState(0)

 function handleIncreament() {
    setScore(prevScore => prevScore + 1)
 }

 function handleDecrement() {
    if (score > 0) {
        setScore(prevScore => prevScore - 1)
    }
    
    
 }

 function handleReset() {
    setScore(0)
 }





  return (
    <div className='counter_page'>
        <h2>Score: {score} </h2>
        <button onClick={handleIncreament}>Increase Score</button>
        <button onClick={handleDecrement}>Decrease Score</button>
        <button onClick={handleReset}>Reset Score</button>
    </div>
  )
}

export default Counter