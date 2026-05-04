import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>{count}</h1>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          increase
        </button>

        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count - 1)}
        >
          decrease
        </button>

        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count = 0)}
        >
          reset
        </button>
      

     </>
  )
}

export default App
