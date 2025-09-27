import { useState } from 'react'

const EditTaskCard = ({ tasks, editTaskState, setEditTaskState, axiosInstance, getTasks }) => {
    const TASK_TYPE = ["To Do", "In Progress", "Done"];
    const TASK_MAP = {"do": 0, "in_progress": 1, "done": 2};
    const { id, task_status: status } = tasks.filter(value => value.id === editTaskState.taskIndex)[0];
    const [editedTask, setEditedTask] = useState({id, status});

    function handleTaskChange(e) {
        const task_status = Object.keys(TASK_MAP)[Number(e.target.value)];

        setEditedTask(prev => ({...prev, [e.target.name]: task_status}));
    }

    async function EditTask() {
        const response = await axiosInstance.post('/api/v1/update-task-status', {...editedTask});
        console.log(response)
        getTasks();

        setEditTaskState({state: false});
    }

    return (
        <div className='block-screen'>
        <div className="card">
            <img onClick={()=>{setEditTaskState(false)}} src="src/assets/plus.svg" />
            <div className="card-content">
            <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: "10px"}}>Task Type
                <select name='status' defaultValue={TASK_MAP[editedTask.task_status]} onChange={handleTaskChange}>
                    {TASK_TYPE.map((type, index) => <option value={index} key={index}>{type}</option>)}
                </select>
            </div>
            <button onClick={EditTask}>Edit Task</button>
            </div>
        </div>
        </div>
    )
}


export default EditTaskCard;