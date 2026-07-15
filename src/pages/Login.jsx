import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const validate = () => {
    const newErrors = {}

    if (!email) {
      newErrors.email = 'ელ-ფოსტა სავალდებულოა'
    } else if (!EMAIL_REGEX.test(email)) {
      newErrors.email = 'ელ-ფოსტის ფორმატი არასწორია'
    }

    if (!password) {
      newErrors.password = 'პაროლი სავალდებულოა'
    } else if (password.length < 6) {
      newErrors.password = 'პაროლი უნდა იყოს მინიმუმ 6 სიმბოლო'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')

    if (!validate()) return

    try {
      await login(email, password)
      navigate('/profile')
    } catch (err) {
      setServerError(err.message)
    }
  }

  return (
    <div className="form-box fade-in">
      <h2>შესვლა</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">ელ-ფოსტა</label>
          <input
            id="email"
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>
        <div className="form-group">
          <label htmlFor="password">პაროლი</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && <p className="error-text">{errors.password}</p>}
        </div>
        {serverError && <p className="error-text">{serverError}</p>}
        <button type="submit" className="btn">
          შესვლა
        </button>
      </form>
      <p style={{ marginTop: '10px', fontSize: '13px' }}>
        სატესტო მომხმარებელი: test@test.com / 123456
      </p>
    </div>
  )
}

export default Login
