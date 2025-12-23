import React, { useState } from 'react'

const UserProfile = () => {
  const [user, setUser] = useState({
    name: 'Akib Admin',
    email: 'admin@example.com',
    role: 'Admin',
    lastLogin: '2025-12-28 10:30 AM',
  })
  const [editMode, setEditMode] = useState(false)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleSaveProfile = () => {
    setEditMode(false)
    setMessage('Profile updated successfully!')
    setTimeout(() => setMessage(''), 3000)
  }

  const handleChangePassword = () => {
    if (!password || !confirmPassword) return setMessage('Fill all fields')
    if (password !== confirmPassword) return setMessage('Passwords do not match')
    setMessage('Password changed successfully!')
    setPassword('')
    setConfirmPassword('')
    setTimeout(() => setMessage(''), 3000)
  }

  return (
    <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4">Manage your profile information</h2>
      {message && <div className="mb-4 p-2 bg-green-50 text-green-700">{message}</div>}

      {!editMode ? (
        <div>
          <div className="flex items-center mb-4 space-x-4">
            <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xl">J</div>
            <div>
              <p className="font-semibold">{user.name}</p>
              <p className="text-gray-500">{user.email}</p>
            </div>
          </div>
          <p><b>Role:</b> {user.role}</p>
          <p><b>Last Login:</b> {user.lastLogin}</p>
          <button onClick={() => setEditMode(true)} className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded-lg">Edit Profile</button>
        </div>
      ) : (
        <div className="space-y-3">
          <input type="text" value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} className="w-full border px-3 py-2 rounded-lg" />
          <input type="email" value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })} className="w-full border px-3 py-2 rounded-lg" />
          <input type="text" value={user.role} disabled className="w-full border px-3 py-2 rounded-lg bg-gray-100" />
          <div className="flex space-x-2">
            <button onClick={handleSaveProfile} className="bg-green-600 text-white px-4 py-2 rounded-lg">Save</button>
            <button onClick={() => setEditMode(false)} className="bg-gray-300 px-4 py-2 rounded-lg">Cancel</button>
          </div>

          <h3 className="font-semibold mt-4">Change Password</h3>
          <input type="password" placeholder="New Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border px-3 py-2 rounded-lg" />
          <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full border px-3 py-2 rounded-lg" />
          <button onClick={handleChangePassword} className="bg-indigo-600 text-white px-4 py-2 rounded-lg mt-2">Change Password</button>
        </div>
      )}
    </div>
  )
}

export default UserProfile
