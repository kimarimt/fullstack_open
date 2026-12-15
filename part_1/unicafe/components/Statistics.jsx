const Statistics = ({ good, neutral, bad }) => {
  const totalReviews = good + neutral + bad
  const avgReviews = ((good - bad) / totalReviews).toFixed(2)
  const positiveReviews = (good / totalReviews).toFixed(2) * 100

  return (
    <p>
      good {good}<br />
      neutral {neutral}<br />
      bad {bad}<br />
      all {totalReviews} <br />
      average {avgReviews} <br />
      positive {positiveReviews}%
    </p>
  )
}

export default Statistics