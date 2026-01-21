import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function DashboardPage() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('access_token')
    console.log(token)
    if (!token) {
      navigate('/')
      return
    }

    const fetchProfile = async () => {
      try {
        const res = await fetch('http://localhost:3000/api/user/profile', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (!res.ok) {
          throw new Error('Unauthorized')
        }

        const data = await res.json()
        setUsername(data.username)
      } catch (err) {
        console.error(err)
        localStorage.removeItem('access_token')
        navigate('/')
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [navigate])

  const logout = () => {
    localStorage.removeItem('access_token')
    navigate('/')
  }

  if (loading) {
    return <p className="p-4">Loading...</p>
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-md">
        <h1 className="text-xl font-semibold text-gray-800">
          Selamat datang, <span className="text-blue-600">{username}</span>
        </h1>

        <button
          onClick={logout}
          className="mt-6 w-full rounded-md bg-red-600 py-2 text-sm font-semibold text-white hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
    </div>
  )
}
