import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [success, setSuccess] = useState(false)
  const navigate = useNavigate()

  const validate = () => {
    const newErrors = {}

    if (!email) {
      newErrors.email = 'ელ-ფოსტა სავალდებულოა'
    } else if (!EMAIL_REGEX.test(email)) {
      newErrors.email = 'ელ-ფოსტის ფორმატი არასწორია'
    }

    if (!password || password.length < 6) {
      newErrors.password = 'პაროლი უნდა იყოს მინიმუმ 6 სიმბოლო'
    }

    if (confirmPassword !== password) {
      newErrors.confirmPassword = 'პაროლები არ ემთხვევა'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setServerError('')

    if (!validate()) return

    try {
      const res = await fetch('https://final-project-1-v1la.onrender.com/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || 'რეგისტრაცია ვერ მოხერხდა')
      }

      setSuccess(true)
      setTimeout(() => navigate('/login'), 1000)
    } catch (err) {
      setServerError(err.message)
    }
  }

  return (
    <div className="form-box fade-in">
      <h2>რეგისტრაცია</h2>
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
        <div className="form-group">
          <label htmlFor="confirmPassword">გაიმეორეთ პაროლი</label>
          <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          {errors.confirmPassword && <p className="error-text">{errors.confirmPassword}</p>}
        </div>
        {serverError && <p className="error-text">{serverError}</p>}
        {success && <p style={{ color: '#2a9d8f' }}>რეგისტრაცია წარმატებულია!</p>}
        <button type="submit" className="btn">
          რეგისტრაცია
        </button>
      </form>
    </div>
  )
}

export default Register
