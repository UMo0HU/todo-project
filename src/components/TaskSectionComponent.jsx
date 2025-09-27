const TaskSectionComponent = ({tasks, taskType, setEditTaskState, deleteTask}) => {
    return (
        <>
            {tasks.map((task) => {
                if(task.task_status === taskType) {
                    return (
                    <div className="tasks" key={task.id}>
                        <div style={{padding: "0px", display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                            <h4>{task.task_title}</h4>
                            <div className="task-options">
                                <img onClick={() => {
                                    setEditTaskState({state: true, taskIndex: task.id})
                                }}  src="src/assets/pen.svg" />
                                <img onClick={() => {deleteTask(task.id)}} src="src/assets/bin.svg" />
                            </div>
                        </div>
                        <p>{task.task_desc}</p>
                    </div>)
                }
            })}
        </>
    )
}

export default TaskSectionComponent;