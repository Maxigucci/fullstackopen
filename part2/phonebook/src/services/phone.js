import axios from 'axios'
const baseUrl = 'http://localhost:3001/persons'

const getAll = () =>{
  return axios
    .get(baseUrl)
    .then(response => response.data)
}

const update = (newRecord, id) => {
  return axios
    .put(`${baseUrl}/${id}`, newRecord)
    .then(response => response.data)
}

const create = newRecord =>{
  return axios
    .post(baseUrl,newRecord)
    .then(response => response.data)
}

const deletePerson = (id) => {
  return axios
    .delete(`${baseUrl}/${id}`)
    .then(response => response.status)
}

export default {getAll, update, create, deletePerson}