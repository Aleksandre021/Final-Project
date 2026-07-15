import { useAuth } from '../context/AuthContext.jsx'

function Profile() {
  const { user } = useAuth()

  return (
    <div className="section fade-in">
      <h2>პროფილი</h2>
      <p>ეს გვერდი ხილულია მხოლოდ ავტორიზებული მომხმარებლისთვის.</p>
      <p>ელ-ფოსტა: {user?.email}</p>
    </div>
  )
}

export default Profile
