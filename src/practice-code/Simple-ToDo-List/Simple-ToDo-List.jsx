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
        task: inputValue
      };
      setList([...list, newTask]);
    } else {
      alert("Please type something! TANGA!")
    }
  }

  return (
    <div className="to-do-list">
      <h2>Simple To-Do List</h2>
      <input type="text" value={inputValue} onChange={(e)=>setInputValue(e.target.value)} placeholder="Add new task..." />
      <button type="button" onClick={handleAddTask}>Add Task</button>
      <div className="list">
        <ul>
          {
            list?.map(task => (<li key={task.id}>{task.task}</li>))
          }
        </ul>
      </div>
    </div>
  );
}

export default SimpleToDoList;