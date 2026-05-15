import '../styles/Sidebar.css'
import Workspace from './Workspace'

function Sidebar() {
  return (
    <div className="sidebar">

      <div className="logo">
        <h1>
          Focus<span>Flow</span>
        </h1>

        <p>productivity os</p>
      </div>

      <div className="profile">

        <div className="avatar">
          AB
        </div>

        <div>
          <h3>Akhil Bharath</h3>
          <p>Deep work mode</p>
        </div>

      </div>
      
      <div>
        <Workspace/>
      </div>

    </div>
  )
}

export default Sidebar