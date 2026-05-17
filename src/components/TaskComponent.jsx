import '../css/TaskComponent.css';
function TaskComponent(props){
    return (
        <div className='taskcomponent'>
            <p>task_title : {props.task_title}</p>
            <p>task_description : {props.task_description}</p>
            <p>task_deadline : {props.task_deadline}</p>
            <p>task_status : {props.task_status}</p>
            <p>task_priority : {props.task_priority}</p>
            <p>task_created : {props.task_created}</p>
        </div>
    );
}
export default TaskComponent;