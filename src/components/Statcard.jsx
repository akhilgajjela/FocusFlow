import '../styles/Statcard.css'

function StatCard(props) {

  return (

    <div
      className="stat-card"

      style={{
        borderTop: `4px solid ${props.color}`
      }}
    >
      <div
  className="card-icon"

  style={{
    color: props.color
  }}
></div>

      <p className="card-title">
        {props.title}
      </p>

      <h1>
        {props.value}
      </h1>

    </div>

  )
}

export default StatCard