export const ShowTask = ({tasklist, setTasklist, task, setTask}) => {
    // Accessed tasklist and setTasklist which we created in App.js

    const handleEdit=(id)=>{
        const selectedTask=tasklist.find(todo=>todo.id===id); //Captures the individual task
        setTask(selectedTask); //Stores the task we captured in setTask
    }
    const handleDelete=(id)=>{
        const updatedTasklist=tasklist.filter(todo=>todo.id !==id);
        // we selected all the elements not equal to our id. Function will leave element with equal id
        setTasklist(updatedTasklist);
    }

  return (
    <section className="showTask">
        <div className="head">
            <div>
                <span className="title">Todo</span>
                <span className="count">{tasklist.length}</span>
            </div>
            <button onClick={()=>setTasklist([])} className="clearAll" >Clear All</button>
        </div>
        <ul>
            {tasklist.map((todo)=>(
                <li key={todo.id}>
                <p>
                    <span className="name">{todo.name}</span>
                    <span className="time">{todo.time}</span>
                </p>
                <i onClick={()=>handleEdit(todo.id)}className="bi bi-pencil-square">Edit</i>
                <i onClick={()=>handleDelete(todo.id)} className="bi bi-trash">Delete</i>
            </li>
            ))}
        
        </ul>
    </section>
  )
}
