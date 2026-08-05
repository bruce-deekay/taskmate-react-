
export const AddTask = ({tasklist, setTasklist, task, setTask}) => {
    // Accessed tasklist and setTasklist which we created in App.js  

    const handleSubmit = (e) =>{
        e.preventDefault();
        // will prevent reload

        if(task.id){
            const date=new Date();
            const updatedTasklist=tasklist.map((todo)=>(
                todo.id===task.id ? {id:task.id, name:e.target.task.value, time:`${date.toLocaleTimeString()} ${date.toLocaleDateString()}`} :todo
                // we basically created a new list by; checked if the id of the task we are editing is equal to the id of the task in the tasklist, if yes then we will update it with the new name and time, else we will keep it as it is
            ));
            setTasklist(updatedTasklist);
            setTask({}); //This will clear the input box after we edit a task
        }else{
            const date=new Date();
            const newTask={id:date.getTime(), name:task.name,time:`${date.toLocaleTimeString()} ${date.toLocaleDateString()}`};
            setTasklist([...tasklist, newTask])
            // ...tasklist=adds all current tasks that we have already, newTask=will add the new task we created
            setTask({});
            // clears the input box after adding a task
            // When we clear the input box, we assigned value(in the input box) to an undefined object, so we will get an error. To avoid that, we will assign the value to an empty object
        }
        // After we submit the form, we will check if the task has an id, if yes then we will update the task, else we will add a new task
        // After we submit the form, we will clear the input box by cleaning setTask by assigning it to an empty object
    }

  return (
    <section className="addTask">
        <form onSubmit={handleSubmit}>
            <input type="text" name="task" value={task.name || ""} autoComplete="off" placeholder="add task" maxLength="25" onChange={(e)=>setTask({...task, name:e.target.value})}/>
            {/* If we do anything, the value will be stored in the task state using setTask in realtime */}
            {/* Used value to add the task we are changing in the input box. It is a fixed value tho*/}
            {/* onChange command enables real-time updates to the task name */}
            {/* Added or empty string to prevent the input from showing undefined. So if task.name is undefined, the default value will be an empty string */}
            <button type="submit">{task.id? "Update" : "Add"}</button>
            {/* Used task.id to display different button text based on whether we are updating or adding a task */}
        </form>
    </section>
  )
}
