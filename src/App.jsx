import './App.css'
import SimpleToDoList from './practice-code/Simple-ToDo-List/Simple-ToDo-List'
import Counter from './practice-code/Counter/Counter'
import ColorPicker from './practice-code/ColorPicker/ColorPicker'
import StopWatch from './practice-code/StopWatch/StopWatch'
import ContactForm from './practice-code/ContactForm/ContactForm'
import CommentSection from './practice-code/Comment-section/Comment-section'

function App() {

  return (
    <main>
      <h1>React Practice</h1>
      <div className="project-container">
        <SimpleToDoList />
        <Counter />
        <ColorPicker />
        <StopWatch />
        <ContactForm />
        <CommentSection />
      </div>
    </main>
  )
}

export default App
