import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [todosArr, setTodosArr] = useState([])
  const [inputTodo, setInputTodo] = useState('')
  const [status, setStatus] = useState('')
  const baseUrl = 'http://localhost:8000'
  
  useEffect(() => {
    fetchData()
  },[])

  // GET
  const fetchData = async () => {
    try {
      const response = await axios.get(`${baseUrl}/todos`)
      const result = response.data
      setTodosArr(result)
      console.log('Frontend todosArr after fetch:', result)

    } catch (e) {
      console.error('Error fetching data:', e)
    }
  }

  // POST
  const saveTodo = async () => {
    try {
      const response = await axios.post(`${baseUrl}/todos`, 
        { todoText: inputTodo }
      )
      const result = response.data

      if (result.success) {
        setStatus(`Message sent: ${result.todo}`)
        setInputTodo('')
        fetchData()
      }
    } catch (e) {
      console.error('Error saving data:', e)
    }
    console.log('Todo saved:', inputTodo)
  }

  // PUT
  // updating the todo list item to: DONE
  const updateTodo = async (todoId) => {
    try {
      const todoToUpdate = todosArr.find(todo => todo.id === todoId) 
      const todoToggle = !todoToUpdate.done
      const response = await axios.put(`${baseUrl}/todos/${todoId}`,
          { done: todoToggle }
        )
      const result = response.data
      
      setTodosArr(prevTodos => {
        return prevTodos.map(todo => {
          if (todo.id === todoToUpdate.id) {
            return result
          } else {
            return todo
          }
        })
      })

    } catch (e) {
      // if todo wasn't found
      if (e.response) {
        console.error("Server responded with an error:", e.response.data)
      } else if (e.request) {
        console.error("No response received from server:", e.request)
      } else {
        console.error("Error setting up the request:", e.message)
      }
    }
  }

  // DELETE
  const deleteTodo = async (idToDelete) => {
    try {
      await axios.delete(`${baseUrl}/todos/${idToDelete}`)
      setTodosArr(prevTodos => {
        const deletedTodoItem = prevTodos.find(todo => todo.id === idToDelete)
        setStatus(`Deleted Todo Item: ${deletedTodoItem.todo}`)
        
        return prevTodos.filter(todo => todo.id !== idToDelete)
      })

    } catch (e) {
      if (e.response) {
        console.error("Server responded with an error:", e.response.data)
        console.error("Status:", e.response.status)
        console.error("Headers:", e.response.headers)
        // You might want to display a user-friendly error message here
      } else if (e.request) {
        // The request was made but no response was received (e.g., network error)
        console.error("No response received from server:", e.request)
        // You might want to display a user-friendly network error message
      } else {
        // Something happened in setting up the request that triggered an Error
        console.error("Error setting up the request:", e.message)
      }
    }
  }

  return (
    <>
      <div>
        <h1>Todo List Lite</h1>
        <h2>Todos:</h2>
        {todosArr.length > 0 ? (
          <ul>
            {todosArr.map((item) => (
              <div>
                <li key={item.id}
                    style={{ display:'flex', alignItems: 'center', gap: '10px' }}
                >
                  <span style={{ textDecoration: item.done ? 'line-through' : 'none' }}>
                    {item.todo}
                  </span>
                  <input  type="checkbox" 
                          checked={item.done || false}
                          onChange={() => updateTodo(item.id)} />
                  <button onClick={() => deleteTodo(item.id)}
                  >Delete Todo</button>
                </li>
              </div>
            ))}
          </ul>
        ) : (
          <p>Loading...</p>
        )}
      </div>
      <div>
        <input  type="text"
                placeholder="Enter Todo Item..."
                value={inputTodo}
                onChange={(e) => setInputTodo(e.target.value)} />
        <button onClick={saveTodo}>Add Todo</button>
      </div>
      {status !== '' && (
        <div style={{ color: "lightgreen" }}>{status}</div>
      )}
    </>
  )
}

export default App
