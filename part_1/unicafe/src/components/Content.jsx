import Part from './Part'

const Content = (props) => (
  <>
    <Part activity={props.part1} exercises={props.exercises1} />
    <Part activity={props.part2} exercises={props.exercises2} />
    <Part activity={props.part3} exercises={props.exercises3} />
  </>
)

export default Content