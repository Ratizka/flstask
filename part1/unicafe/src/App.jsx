import { useState } from 'react'

const Statistics = ({ good, bad, neutral }) => {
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
      <table>
        <tbody>
          <StatisticLine text="good" stat={good}></StatisticLine>
          <StatisticLine text="neutral" stat={neutral}></StatisticLine>
          <StatisticLine text="bad" stat={bad}></StatisticLine>
          <StatisticLine text="all" stat={all} ></StatisticLine>
          <StatisticLine text="mean" stat={mean}></StatisticLine>
          <StatisticLine text="positive" stat={positive + " %"} ></StatisticLine>
        </tbody>
      </table>
    </>
  )

}

const StatisticLine = ({ text, stat }) => {
  return (
    <tr>
      <td>
        {text}
      </td>
      <td>
        {stat}
      </td>
    </tr>
  )
}

const Button = ({ onClick, text }) => {

  return (
    <>
      <button onClick={onClick}> {text} </button>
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
      <Button text="good" onClick={increaseGood}></Button>
      <Button text="neutral" onClick={increaseNeutral}></Button>
      <Button text="bad" onClick={increaseBad}></Button>

      <Statistics good={good} neutral={neutral} bad={bad}></Statistics>
    </div>
  )
}

export default App