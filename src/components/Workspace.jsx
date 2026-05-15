import '../styles/Workspace.css'

function Workspace(){
    return(
        <div className="workspace">
            <p className="workspace-title">Workspace</p>
            <ul>
                <li className='active'>DashBoard</li>
                <li>Tasks</li>
                <li>Goals</li>
                <li>Notes</li>
            </ul>
        <p className='workspace-title'>INSIGHTS</p>
            <ul>
                <li>Analatyics</li>
                <li>Settings</li>
            </ul>
            <div className="logout">

  <button>
    Logout
  </button>

</div>
        </div>
        
    )
}

export default Workspace