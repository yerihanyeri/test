import { useState } from 'react'

const App = () => {
  const [count, setCount] = useState(0)

  return (
    <>
      <h2>숫자 카운트</h2>
      <p>현재 숫자 ({count})</p>
      <button onClick={() => setCount(count + 1)}>하나 늘려</button>
      <button onClick={() => setCount(count - 1)}>하나 줄여</button>
    </>
  )
}

export default App
