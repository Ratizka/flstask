import { useState } from 'react'

const Statistics = ( {good, bad, neutral} ) => {
  const all = good + bad + neutral
  const mean = (good - bad) / all
  const positive = good / all * 100

  if (all < 1) {
    return (
      <p> No feedback given</p>
    )
  }

  return (
      <>
        <h1>statistics</h1>
        <p>good {good}</p>
        <p>neutral {neutral}</p>
        <p>bad {bad}</p>
        <p>all {all} </p>
        <p>mean {mean}</p>
        <p>positive {positive} %</p>
      </>
  )

}

const App = () => {
  // tallenna napit omaan tilaansa
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const increaseGood = () => {
    const goodupdated = good + 1
    setGood(goodupdated)
  }

  const increaseNeutral = () => {
    const updatedNeutral = neutral + 1
    setNeutral(updatedNeutral)
  }

  const increaseBad = () => {
    const updatedBad = bad + 1
    setBad(updatedBad)
  }

  return (
    <div>
      <h1>give feedback</h1>
      <button onClick={increaseGood}> good </button>
      <button onClick={increaseNeutral}>neutral</button>
      <button onClick={increaseBad}>bad</button>
      
      <Statistics good={good} neutral={neutral} bad={bad}></Statistics>
      </div>
  )
}

export default App