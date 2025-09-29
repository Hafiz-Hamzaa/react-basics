import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import Todos from "./components/todos";
import './App.css'

function App() {
  const todoItems = [
    {name: 'Go to College' , dueDate: '18/09/2025'},
    {name: 'Buy a Milk' , dueDate: '18/09/2025'},
    {name: 'Goodbye' , dueDate: '18/09/2025'}
  ]
  return <center className="todo-container">
    <AppName />
    <AddTodo />
    <Todos todoItems={todoItems}/>
  </center>

}

export default App;
