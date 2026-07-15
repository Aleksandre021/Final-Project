import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

const users = [{ email: 'test@test.com', password: '123456' }]

function createToken(email) {
  return Buffer.from(`${email}:${Date.now()}`).toString('base64')
}

app.post('/api/register', (req, res) => {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ message: 'ელ-ფოსტა და პაროლი სავალდებულოა' })
  }

  const existing = users.find((u) => u.email === email)
  if (existing) {
    return res.status(400).json({ message: 'მომხმარებელი უკვე არსებობს' })
  }

  users.push({ email, password })
  res.status(201).json({ message: 'რეგისტრაცია წარმატებულია' })
})

app.post('/api/login', (req, res) => {
  const { email, password } = req.body
  const user = users.find((u) => u.email === email && u.password === password)

  if (!user) {
    return res.status(401).json({ message: 'ელ-ფოსტა ან პაროლი არასწორია' })
  }

  const token = createToken(email)
  res.json({ email, token })
})

app.get('/api/profile', (req, res) => {
  const auth = req.headers.authorization

  if (!auth) {
    return res.status(401).json({ message: 'ავტორიზაცია საჭიროა' })
  }

  res.json({ message: 'დაცული მონაცემი' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
