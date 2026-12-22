const Total = ({ parts }) => {
  const total = parts
    .reduce((prev, curr) => prev + curr.exercises, 0)
  
  return (
    <p>
      <strong>Total of {total} exercises</strong>
    </p>
  )
}

export default Total