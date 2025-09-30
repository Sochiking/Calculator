import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Cal from './assets/Component/Cal.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
   <Cal/>
      </div>
  
    </>
  )
}

export default App
