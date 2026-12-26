import { useState, useEffect } from 'react'
import phoneServices from './services/phone'
import Notification from './components/Notification'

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

const Persons =({persons, filter, onPersonDelete})=>{
  return (
    persons
      .filter(person => person.name.toLowerCase().includes(filter.toLowerCase()))
      .map((person, i) => {
      return <p key={person.id}>{`${person.name} ${person.number}`} <button onClick={() => onPersonDelete(person)}>delete</button></p>
      })       
  )
}

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [newFilter, setNewFilter] = useState('')
  const [message, setMessage] = useState(null)

  useEffect(() => {
    phoneServices
      .getAll()
      .then(initialPersons => {
        setPersons(initialPersons)
      })
  }, [])
  
  const handleFilterChange = event => setNewFilter(event.target.value)
  const handleNameChange = event => setNewName(event.target.value)
  const handleNumberChange = event => setNewNumber(event.target.value)
  const handleDelete = person => {
    if (window.confirm(`Delete ${person.name}?`)) {
      phoneServices
        .deletePerson(person.id)
        .then(() => setPersons(persons.filter(p => p.id !== person.id)))
        .catch(err => {
          setMessage({text: `Information of ${person.name} has already been removed from the server.`, type: 'error'})
          setPersons(persons.filter(p => p.id !== person.id))
          setTimeout(() => { setMessage(null) }, 2000)
        })
    }
  }

  const addPerson = (event) => {
    event.preventDefault()
    let person = persons.find(person => person.name === newName)
    if(person){
      if (window.confirm(`${newName} is already added to the phonebook, replace the old number with a new one?`)) {
        phoneServices
          .update({...person,number: newNumber}, person.id)
          .then(returnedPerson => {
            setPersons(persons.map(p => p.id === returnedPerson.id ? returnedPerson : p))
            setMessage({text: `${returnedPerson.name}'s phone number has been updated.`, type: 'success'})
            setTimeout(() => { setMessage(null) }, 2000)
          })
          .catch(err => {
            setMessage({text: `Information of ${person.name} has already been removed from the server.`, type: 'error'})
            setPersons(persons.filter(p => p.id !== person.id))
            setTimeout(() => { setMessage(null) }, 2000)
          })
      }
    }else{
      phoneServices
        .create({name: newName, number: newNumber})
        .then(returnedPerson => {
          setPersons(persons.concat(returnedPerson))
          setMessage({text: `${returnedPerson.name} has been added to the phonebook.`, type: 'success'})
          setTimeout(() => { setMessage(null) }, 1500)
        })
    }
    setNewName(''); setNewNumber('')
  }
  
  return (
    <div>
      <h2>Phonebook</h2>
      <Notification message={message} />
      <Filter value={newFilter} handler={handleFilterChange} />
      <h2>add a new</h2>
      <PersonForm onSubmit={addPerson} nameValue={newName} onNameChange={handleNameChange} numberValue={newNumber} onNumberChange={handleNumberChange} />
      <h2>Numbers</h2>
      <Persons persons={persons} filter={newFilter} onPersonDelete={handleDelete} />
    </div>
  )
}

export default App