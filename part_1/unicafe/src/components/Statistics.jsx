import StatisticLine from './StatisticLine'

const Statistics = ({ good, neutral, bad }) => {
  const totalReviews = good + neutral + bad
  const avgReviews = ((good - bad) / totalReviews).toFixed(2)
  const positiveReviews = (good / totalReviews).toFixed(2) * 100

  return (
    <>
      <StatisticLine text='good' value={good} />
      <StatisticLine text='neutral' value={neutral} />
      <StatisticLine text='bad' value={bad} />
      <StatisticLine text='all' value={totalReviews} />
      <StatisticLine text='average' value={avgReviews} />
      <StatisticLine text='positive' value={positiveReviews} />
    </>
  )
}

export default Statistics