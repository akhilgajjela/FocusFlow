import { useState, useEffect } from 'react'

import '../styles/Clock.css'

function Clock() {

  const [time, setTime] = useState(
    new Date().toLocaleTimeString()
  )

  useEffect(() => {

    setInterval(() => {

      setTime(
        new Date().toLocaleTimeString()
      )

    }, 1000)

  }, [])

  const day = new Date().toLocaleDateString(
    'en-US',
    {
      weekday: 'long'
    }
  )

  const date = new Date().toLocaleDateString(
    'en-US',
    {
      day: 'numeric',
      month: 'long'
    }
  )

  return (

    <div className="clock">

      <h1>
        {time}
      </h1>

      <p>
        {day}, {date}
      </p>

    </div>

  )
}

export default Clock