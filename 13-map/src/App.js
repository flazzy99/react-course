import { useState } from 'react'
import './App.css'
import Button from './components/Button'
import Counter from './components/Counter'

const texts = [
  'click me 1',
  'click me 2',
  'click me 3',
  'click me 4',
  'click me 5',
]

function App() {
  const [count, setCount] = useState(0)
  const incrementCount = () => {
    setCount(count + 1)
    console.log(count)
  }

  return (
    <div className="App">
      <Counter count={count}></Counter>
      {texts.map((text, index) => {
        console.log(index, text)
        return (
          <Button onClick={incrementCount} text={text} key={index}></Button>
        )
      })}
    </div>
  )
}

export default App
