import { useState } from 'react'

import Resources from './components/Resources'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
       <Resources />
    </>
  )
}

export default App
