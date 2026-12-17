const Course = ({ course }) => {
    console.log(course)
    return (
        <div>
        {course.map(items => <Header key={items.id} names={items.name}></Header>)}
        {course.map(items => <Content key={items.id} course={items.parts}></Content>)}
        </div>
    )

}

const Header = ({ names }) => {
    console.log(names)
    return (
        <h2>
            {names}
        </h2>
    )
}

const Content = ({ course }) => {
    //console.log(course)
    return (
        <div>
            {course.map(items => <Part key={items.name} props={items}></Part>)}
            <Total exercises={course}></Total>
        </div>
    )
}

const Part = ({ props }) => {
    //console.log(props)
    return (
        <p> {props.name} {props.exercises} </p>
    )
}

const Total = ({ exercises }) => {
    return (
        <p>
            Total exercises {exercises.reduce((accumulator, currentValue) => accumulator + currentValue.exercises, 0)} 
        </p>
    )

}

export default Course