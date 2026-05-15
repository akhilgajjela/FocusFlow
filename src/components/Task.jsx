import '../styles/Task.css'

function Tasks() {

  const tasks = [
    'Finish React Dashboard',
    'Workout for 1 hour',
    'Study JavaScript',
    
  ]

  return (

    <div className="tasks-card">

      <h3>
        Recent Tasks
      </h3>

      <ul>

        {
          tasks.map((task) => (

            <li>
              ✅ {task}
            </li>

          ))
        }

      </ul>

    </div>

  )
}

export default Tasks