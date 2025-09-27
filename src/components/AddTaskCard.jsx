import { useState } from 'react'
const TASK = {
    title: '',
    desc: '', 
    status: 'do'
};

function AddTaskCard({setAddTaskState, axiosInstance, getTasks }) {
    const [addedTask, setAddedTask] = useState(TASK);
    function handleTaskChange(e) {
        setAddedTask(prev => ({...prev, [e.target.name]: e.target.value}))
    }

    async function addNewTask() {
        await axiosInstance.post('/api/v1/create-task', {...addedTask});

        await getTasks();

        setAddTaskState(false);
    }

    return (
        <div className='block-screen'>
        <div className="card">
            <img onClick={()=>{setAddTaskState(false)}} src="src/assets/plus.svg" />
            <div className="card-content">
            <label htmlFor="taskName">Enter Task Name</label>
            <input type="text" id='taskName' name='title' value={addedTask.title} onChange={handleTaskChange}/>
            <label htmlFor="taskDesc">Enter Task Desc</label>
            <input type="text" id='taskDesc' name='desc' value={addedTask.desc} onChange={handleTaskChange}/>
            <button onClick={() => addNewTask()}>Add Task</button>
            </div>
        </div>
        </div>
    )
}

export default AddTaskCard;