
export const AddTask = ({tasklist, setTasklist, task, setTask}) => {
    // Accessed tasklist and setTasklist which we created in App.js  

    const handleSubmit = (e) =>{
        e.preventDefault();
        // will prevent reload

        if(task.name){
            const date=new Date();
            const updatedTasklist=tasklist.map((todo)=>(
                todo.id===task.id ? {id:task.id, name:e.target.task.value, time:`${date.toLocaleTimeString()} ${date.toLocaleDateString()}`} :todo
                // we basically created a new list by; checked if the id of the task we are editing is equal to the id of the task in the tasklist, if yes then we will update it with the new name and time, else we will keep it as it is
            ));
            setTasklist(updatedTasklist);
        }else{
        const date=new Date();
        const newTask={id:date.getTime(), name:task.name,time:`${date.toLocaleTimeString()} ${date.toLocaleDateString()}`};
        setTasklist([...tasklist, newTask])
        // ...tasklist=adds all current tasks that we have already, newTask=will add the new task we created
        e.target.task.value="";
        // clears the input box after adding a task
        }

    }

  return (
    <section className="addTask">
        <form onSubmit={handleSubmit}>
            <input type="text" name="task" value={task.name} autoComplete="off" placeholder="add task" maxLength="25" onChange={(e)=>setTask({...task, name:e.target.value})}/>
            {/* Used value to add the task we are changing in the input box. It is a fixed value tho*/}
            {/* onChange command enables real-time updates to the task name */}
            <button type="submit">Add</button>
        </form>
    </section>
  )
}
