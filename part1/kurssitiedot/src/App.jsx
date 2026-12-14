const App = () => {
  const course = {
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10
      },
      {
        name: 'Using props to pass data',
        exercises: 7
      },
      {
        name: 'State of a component',
        exercises: 14
      }
    ]
  }

  return (
    <div>
      <Header part={course} />
      <Content part={course} />
      <Total part={course} />
    </div>
  )
}

const Header = (props) => {
  return (
    <h1> {props.part.name} </h1>
  )
}

const Content = (props) => {
  console.log(props)
  return (
    <div>
      <Part part={props.part.parts[0]} />
      <Part part={props.part.parts[1]} />
      <Part part={props.part.parts[2]} />
    </div>
  )
}

const Total = (props) => {
  return (
    <p> {props.part.parts[0].exercises + props.part.parts[1].exercises + props.part.parts[2].exercises} </p>
  )
}

const Part = (props) => {
  return (
    <p> {props.part.name} {props.part.exercises} </p>
  )
}


export default App