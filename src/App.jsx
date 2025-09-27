import { useState, useEffect } from 'react'

import axios from 'axios'

import TaskSectionComponent from './components/TaskSectionComponent'
import EditTaskCard from './components/EditTaskCard'
import AddTaskCard from './components/AddTaskCard'
import './App.css'

const instance = axios.create({
  baseURL: 'http://localhost:8811',
  timeout: 1000,
});


function App() {
  //Tasks Arrays:
  const [tasks, setTasks] = useState([]);

  //Cards Controller:
  const [addTaskState, setAddTaskState] = useState(false);
  const [editTaskState, setEditTaskState] = useState({state: false, taskIndex: undefined, taskType: undefined});
  
  let addTaskCard;
  let editTaskCard;

  // get data:
  async function getTasks() {
    try {
      const {data: response} = await instance({
        url: '/api/v1/get-tasks',
        method: 'get'
      });

      setTasks(response);
    }
    catch(error) {
      console.error(error.message)
    }
  }

  useEffect(() => getTasks, [])

  //delete task:
  async function deleteTask(id) {
    const response = await instance({
      url: `/api/v1/delete-task/${id}`,
      method: 'post',
    });
    console.log(response);
    await getTasks();
  }

  async function searchByTaskTitle(e) {
    if(e.target.value === '') {
      getTasks();
      return;
    }

    const {data: response} = await instance.get(`/api/v1/get-task-by-title/${e.target.value}`);
    setTasks(response);
  }

  //controll add & edit cards:
  if(addTaskState) {
    addTaskCard = <AddTaskCard tasks={tasks} setTasks={setTasks} setAddTaskState={setAddTaskState} axiosInstance={instance} getTasks={getTasks}/>
  }
  else {
    addTaskCard = <></>
  }

  if(editTaskState.state) {
    editTaskCard = <EditTaskCard tasks={tasks} setTasks={setTasks} editTaskState={editTaskState} setEditTaskState={setEditTaskState} axiosInstance={instance} getTasks={getTasks}/>
  }
  else {
    editTaskCard = <></>
  }
  

  return (
    <>
      {addTaskCard}
      {editTaskCard}
      <div className='container'>
          <nav>
            <div className="site-title">
              <img src="src/assets/icon.png"/>
              <p>Taskly</p>
            </div>
            <div className="search-field">
              <input placeholder="Search" onChange={searchByTaskTitle} />
              <img src="src/assets/search.svg" />
            </div>
          </nav>
          <div className="inner-container">
              <div className="new-task-header">
                <h2>Tasks</h2>
                <button onClick={() => {setAddTaskState(true)}}>New task</button>
              </div>
              <div className="tasks-container">
                <div className="todo-container">
                  <h3>To do</h3>
                  <TaskSectionComponent tasks={tasks}  taskType={'do'} setEditTaskState={setEditTaskState} deleteTask={deleteTask}/>
                </div>
                <div className="in-progress-container">
                  <h3>In progress</h3>
                    <TaskSectionComponent tasks={tasks}  taskType={'in_progress'} setEditTaskState={setEditTaskState} deleteTask={deleteTask}/>
                </div>
                <div className="done-container">
                  <h3>Done</h3>
                  <TaskSectionComponent tasks={tasks}  taskType={'done'} setEditTaskState={setEditTaskState} deleteTask={deleteTask}/>
                </div>
              </div>
          </div>
        </div>
    </>
  )
}

export default App
