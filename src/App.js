
import { Header } from './components/Header';
import { ShowTask } from './components/ShowTask';
import { AddTask } from './components/AddTask';
import { useState } from 'react';

import './App.css';

function App() {
  const[tasklist, setTasklist] = useState([]); //Empty array
  // created tasklist and setTasklist
  const[task, setTask]=useState({}); //Empty object
// created task state to help in editing a task in the input box. We will store the task we want to edit in this state and then we will use it to update the tasklist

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
