import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { apiClient, getApiBaseUrl } from './utils/api'

interface User {
  _id: string
  name: string
  email: string
  role: string
}

interface Activity {
  _id: string
  userId: { name: string }
  type: string
  duration: number
  createdAt: string
}

function App() {
  const [count, setCount] = useState(0)
  const [users, setUsers] = useState<User[]>([])
  const [activities, setActivities] = useState<Activity[]>([])
  const [apiBaseUrl, setApiBaseUrl] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setApiBaseUrl(getApiBaseUrl())
        
        const [usersData, activitiesData] = await Promise.all([
          apiClient.getUsers(),
          apiClient.getActivities(),
        ])
        
        setUsers(usersData.users || [])
        setActivities(activitiesData.activities || [])
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch data')
        console.error('Error fetching data:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Octofit Tracker</h1>
          <p>
            API Base URL: <code>{apiBaseUrl}</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>API Status</h2>
          {loading && <p>Loading data...</p>}
          {error && <p style={{ color: 'red' }}>Error: {error}</p>}
          {!loading && !error && (
            <>
              <div>
                <h3>Users ({users.length})</h3>
                {users.length > 0 ? (
                  <ul>
                    {users.slice(0, 3).map((user) => (
                      <li key={user._id}>{user.name} - {user.role}</li>
                    ))}
                  </ul>
                ) : (
                  <p>No users found</p>
                )}
              </div>
              <div>
                <h3>Recent Activities ({activities.length})</h3>
                {activities.length > 0 ? (
                  <ul>
                    {activities.slice(0, 3).map((activity) => (
                      <li key={activity._id}>
                        {activity.userId.name} - {activity.type} ({activity.duration}m)
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No activities found</p>
                )}
              </div>
            </>
          )}
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Resources</h2>
          <p>Learn more about Octofit Tracker</p>
          <ul>
            <li>
              <a href="https://github.com" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Docs
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
