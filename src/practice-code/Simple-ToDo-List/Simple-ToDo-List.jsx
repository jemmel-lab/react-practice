import './Simple-ToDo-List.css';
import { useState, useEffect } from "react";

function SimpleToDoList() {
  const [inputValue, setInputValue] = useState('');

  const [list, setList] = useState(() => {
    const saved = localStorage.getItem('list');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('list', JSON.stringify(list));
  }, [list]);

  function handleAddTask() {
    if(inputValue.trim()) {
      const newTask = {
        id: Date.now(),
        task: inputValue,
        complete: false
      };
      setList(prevList => [...prevList, newTask]);
      setInputValue('');
    } else {
      alert("Please type something! TANGA!")
    }
  }

  function handleDeleteTask(id) {
    setList(prevList => prevList.filter(task => task.id !== id))
  }

  function handleToggleComplete(id) {
    setList(prevList => prevList.map(task => 
      task.id === id ? {...task, complete: !task.complete} : task
    ))
  }

  return (
    <div className="to-do-list">
      <h2>Simple To-Do List</h2>
      <span>{list.filter(task=>task.complete).length}/{list.length}</span>
      <div className="control">
        <input type="text" value={inputValue} onChange={(e)=>setInputValue(e.target.value)} placeholder="Add new task..." />
        <button type="button" onClick={handleAddTask}>Add Task</button>
      </div>
      <div className="list">
        <ul>
          {
            list?.map(task => (<li key={task.id}>
                                <input type="checkbox" onChange={()=>handleToggleComplete(task.id)} checked={Boolean(task.complete)}/>
                                {task.task}
                                <button type="button" onClick={()=>handleDeleteTask(task.id)}>Delete</button>
                              </li>))
          }
        </ul>
      </div>
    </div>
  );
}

export default SimpleToDoList;