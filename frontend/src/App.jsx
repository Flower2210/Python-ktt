import { useEffect, useState } from "react"

function App() {
  const [value, setValue] = useState(0)
  const [text, setText] = useState("Жду старт")
  const [error, setError] = useState("")

  useEffect(() => {
    const source = new EventSource("http://127.0.0.1:8000/api/progress")
    let done = false

    source.addEventListener("progress", (event) => {
      const data = JSON.parse(event.data)
      setValue(data.value)
      setText(data.text)
      setError("")
    })

    source.addEventListener("complete", (event) => {
      const data = JSON.parse(event.data)
      done = true
      setValue(data.value)
      setText(data.text)
      source.close()
    })

    source.onerror = () => {
      if (done) {
        return
      }
      setError("Связь оборвалась. Обновите страницу.")
      source.close()
    }

    return () => {
      source.close()
    }
  }, [])

  return (
    <div className="page">
      <h1>Загрузка отчёта</h1>
      <progress value={value} max="100"></progress>
      <p className="percent">{value}%</p>
      <p>{text}</p>
      {error ? <p className="error">{error}</p> : null}
    </div>
  )
}

export default App
