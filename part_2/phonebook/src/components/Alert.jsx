const Alert = ({ message, color }) => {
  const styles = {
    color,
    borderColor: color
  }

  return (
    <p className='alert' style={styles}>
      {message}
    </p>
  )
}

export default Alert