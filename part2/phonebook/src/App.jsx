import { useState, useEffect } from 'react'
import axios from 'axios'

const Filter =({value, handler})=> {
  return <div>filter shown with: <input type="text" value={value} onChange={handler} /></div>
}

const PersonForm =({onSubmit, nameValue, onNameChange, numberValue, onNumberChange})=> {
  return (
    <form onSubmit={onSubmit}>
      <div>
        name: <input required value={nameValue} onChange={onNameChange} />
      </div>
      <div>number: <input required type='tel' value={numberValue} onChange={onNumberChange} /></div>
      <div>
        <button type="submit">add</button>
      </div>
    </form>
  )
}

const Persons =({persons, filter})=>{
  return (
    persons.filter(person => person.name.toLowerCase().includes(filter.toLowerCase())).map((person, i) => <p key={person.id}>{`${person.name} ${person.number}`}</p>)
  )
}

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [newFilter, setNewFilter] = useState('')

  useEffect(() => {
    axios
      .get('http://localhost:3001/persons')
      .then(response => setPersons(response.data))
  })
  
  const handleFilterChange = event => setNewFilter(event.target.value)
  const handleNameChange = event => setNewName(event.target.value)
  const handleNumberChange = event => setNewNumber(event.target.value)

  const addPerson = (event) => {
    event.preventDefault()

    if(persons.some(person => person.name===newName)){
      alert(`${newName} is already added to the phonebook`)
    }else{
      setPersons(persons.concat({name: newName, number: newNumber, id: persons.length+=1}))
    }
    setNewName(''); setNewNumber('')
  }

  return (
    <div>
      <h2>Phonebook</h2>
        <Filter value={newFilter} handler={handleFilterChange} />
      <h2>add a new</h2>
      <PersonForm onSubmit={addPerson} nameValue={newName} onNameChange={handleNameChange} numberValue={newNumber} onNumberChange={handleNumberChange} />
      <h2>Numbers</h2>
      <Persons persons={persons} filter={newFilter} />
    </div>
  )
}

export default App