const express = require('express')
const cors = require('cors')
const { v4: uuid } = require('uuid')

const PORT = 8000
const app = express()

app.use(express.json())
app.use(cors())

// const testTodos = [
//   {id: 1, todo: "this is the first todo"},
//   {id: 2, todo: "this is #2"}
// ]

const todosArr = []

// GET
app.get('/todos', (req, res) => {
  console.log('GET route hit')
  console.log('Current todosArr in GET route:', todosArr)
  res.json(todosArr)
})

// POST
app.post('/todos', (req, res) => {
  console.log('POST route hit')
  const { todoText } = req.body
  const generateId = uuid()

  const updatedTodos = { 
    id: generateId,
    todo: todoText,
    done: false 
  }

  todosArr.push(updatedTodos)
  res.status(201).json({ success: true, ...updatedTodos })
})

// PUT
app.put('/todos/:id', (req, res) => {
  const { id } = req.params
  const { done } = req.body
  const todoIndex = todosArr.findIndex(todo => todo.id === id)

  if (todoIndex === -1) {
    return res.status(404).json({ Error: 'Todo item not found' })
  }

  const updatedTodo = todosArr[todoIndex]
  todosArr[todoIndex] = { ...updatedTodo, done: done }
  
  res.status(200).json(todosArr[todoIndex])
})

// DELETE
app.delete('/todos/:id', (req, res) => {
  const { id } = req.params
  const todoIndex = todosArr.findIndex(todo => todo.id === id)
  
  if (todoIndex === -1) {
    return res.status(404).json({ Error: 'Todo item not found' })
  }

  todosArr.splice(todoIndex, 1)
  
  res.status(204).end()
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})

