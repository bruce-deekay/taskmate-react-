
import { Header } from './components/Header';
import { ShowTask } from './components/ShowTask';
import { AddTask } from './components/AddTask';
import { useEffect, useState } from 'react';

import './App.css';

function App() {
  const[tasklist, setTasklist] = useState(JSON.parse(localStorage.getItem('tasklist')) || []); //If we have a tasklist in local storage, we will use it, else we will use an empty array
  // created tasklist and setTasklist
  const[task, setTask]=useState({}); //Empty object
// created task state to help in editing a task in the input box. We will store the task we want to edit in this state and then we will use it to update the tasklist

useEffect(()=>{
  localStorage.setItem('tasklist', JSON.stringify(tasklist));
  // Whenever we add a task, we will update the local storage with the new tasklist
}, [tasklist]);

  return (
    <div className="App">
      <Header/>
      <AddTask tasklist={tasklist} setTasklist={setTasklist} task={task} setTask={setTask}/>
      {/* Assiged tasklist and setTasklist */}
      <ShowTask tasklist={tasklist} setTasklist={setTasklist} task={task} setTask={setTask}/>
      {/* AddTask and ShowTask are children with information */}
    </div>
  );
}

export default App;
