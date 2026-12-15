import { useState } from 'react'

const App = () => {
  const [selected, setSelected] = useState(0)

  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when dianosing patients.',
    'The only way to go fast, is to go well.'
  ]

  const len = anecdotes.length
  const [votesList, setVotes] = useState(Array(len).fill(0))

  const randomAnecdote = () => {
    const random = Math.floor(Math.random() * len)
    setSelected(random)
  }

  const vote = () => {
    const copy = [...votesList]
    copy[selected] += 1
    setVotes(copy)
  }

  return (
    <div>
      <h1>Anecdote of the dayt</h1>
      <p>{anecdotes[selected]}</p>
      <p>Anectode has {votesList[selected]} votes</p>
      <button onClick={vote}> vote </button>
      <button onClick={randomAnecdote}> next anecdotes </button>
      <h1>Anectode with most votes</h1>
      <MostVotes anecdotes={anecdotes} votes={votesList}></MostVotes>
    </div>
  )
}

const MostVotes = ({ anecdotes, votes }) => {
  const highestVote = votes.indexOf(Math.max(...votes))

  return (
    <>
      <p>{anecdotes[highestVote]}</p>
      <p>Anecdotes has {votes[highestVote]} votes </p>
    </>
  )

}

export default App