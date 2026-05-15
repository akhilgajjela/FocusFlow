import { useState } from 'react'

import '../styles/Goals.css'

function Goals() {

  const [input, setInput] = useState('')

  const [goals, setGoals] = useState([
    'Complete React Dashboard',
    'Learn Backend Development',
    'Build Portfolio Website'
  ])

  function addGoal() {

    if(input.trim() === '') return

    setGoals([
      ...goals,
      input
    ])

    setInput('')
  }

  function deleteGoal(goalToDelete){

    setGoals(

      goals.filter((goal) => goal !== goalToDelete)

    )
  }

  return (

    <div className="goals-card">

      <h3>
        Goals
      </h3>

      <div className="goal-input-box">

        <input
          type="text"
          placeholder="Add a new goal..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={addGoal}>
          Add
        </button>

      </div>

      <ul>

        {
          goals.slice(-3).map((goal, index) => (

            <li key={index}>

              <span>
                🎯 {goal}
              </span>

              <button
                onClick={() => deleteGoal(goal)}
              >
                ✕
              </button>

            </li>

          ))
        }

      </ul>

    </div>

  )
}

export default Goals