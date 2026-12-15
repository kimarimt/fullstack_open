import { useState } from 'react'
import Button from './components/Button'
import Statistics from './components/Statistics'

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <>
      <div>
        <h2>Give Feedback</h2>
        <Button 
          text='Good' 
          onClick={() => setGood(good + 1)} 
        />
        <Button 
          text='Neutral' 
          onClick={() => setNeutral(neutral + 1)} 
        />
        <Button 
          text='Bad' 
          onClick={() => setBad(bad + 1)} 
        />
      </div>
      <div>
        <h2>Statistics</h2>
        {good || neutral || bad 
          ? (
            <Statistics
              good={good}
              neutral={neutral}
              bad={bad}
            />
          ) : <p>No feedback given</p>
        }
      </div>
    </>
  )
}

export default App