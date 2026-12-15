import { useState } from 'react'

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const totalReviews = good + neutral + bad
  const avgPercentage = ((good - bad) / totalReviews).toFixed(2)
  const positiveReviewPercentage = (good / totalReviews).toFixed(2) * 100

  return (
    <>
      <div>
        <h2>Give Feedback</h2>
        <button onClick={() => setGood(good + 1)}>
          Good
        </button>
        <button onClick={() => setNeutral(neutral + 1)}>
          Neutral
        </button>
        <button onClick={() => setBad(bad + 1)}>
          Bad
        </button>
      </div>
      <div>
        <h2>Statistics</h2>
        <p>
          good {good}<br />
          neutral {neutral}<br />
          bad {bad}<br />
          all {totalReviews} <br />
          average {avgPercentage} <br />
          positive {positiveReviewPercentage}%
        </p>
      </div>
    </>
  )
}

export default App