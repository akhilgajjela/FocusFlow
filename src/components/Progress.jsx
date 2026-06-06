import '../styles/Progress.css'

function Progress() {

  return (

    <div className="progress-card">

      <div className="progress-header">

        <h3>
          Today's Progress
        </h3>

        <span>
          80%
        </span>

      </div>

      <div className="progress-bar">

        <div className="progress-fill"></div>

      </div>

    </div>

  )
}

export default Progress