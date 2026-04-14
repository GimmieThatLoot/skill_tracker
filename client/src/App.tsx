import { useEffect, useState } from 'react'

function App() {
  const [message, setMessage] = useState('Загрузка...')

  useEffect(() => {
    fetch('http://localhost:5000/api/hello')
      .then(res => res.json())
      .then(data => setMessage(data.message))
  }, [])

  return (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h1>SkillTracker</h1>
      <p>Ответ от бэкенда: <strong>{message}</strong></p>
    </div>
  )
}

export default App