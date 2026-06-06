import '../styles/Dashboard.css'
import Notes from './Notes'


import {
  FaClock,
  FaCheckCircle,
  FaBolt
} from 'react-icons/fa'

import Clock from './Clock'
import StatCard from './Statcard'
import Progress from './Progress'
import Tasks from './Task'
import Goals from './Goals'

function Dashboard() {

  return (

    <div className='dashboard'>

      <div className='dashboard-header'>

        <div>

          <h2 className='dashboard-title'>
            Welcome Back, Akhil 👋
          </h2>

          <p>
            Here's your day at a glance. Stay focused.
          </p>

        </div>

        <Clock />

      </div>

      <div className="dashboard-main">

        <div className="left-section">

          <div className="stats-container">

            <StatCard
              title="Focus Hours"
              value="6.5h"
              color="#7c6af7"
              icon={<FaClock />}
            />

            <StatCard
              title="Tasks Done"
              value="12"
              color="#4da3ff"
              icon={<FaCheckCircle />}
            />

            <StatCard
              title="Efficiency"
              value="92%"
              color="#32d296"
              icon={<FaBolt />}
            />

          </div>

          <Progress />

          <Notes />

        </div>

        <div className="right-section">

          <Goals />
          <Tasks />

        </div>

      </div>

    </div>

  )
}

export default Dashboard