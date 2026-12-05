import './App.css'
import SimpleToDoList from './practice-code/Simple-ToDo-List/Simple-ToDo-List'
import Counter from './practice-code/Counter/Counter'

function App() {

  return (
    <main>
      <h1>React Practice</h1>
      <div className="project-container">
        <SimpleToDoList />
        <Counter />
      </div>
    </main>
  )
}

export default App
