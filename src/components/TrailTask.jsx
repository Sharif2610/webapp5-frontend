import axios from "axios";
import { useEffect } from "react";
import { useState } from "react";
import TaskComponent from "./TaskComponent";
function TrailTask(){
    let [data,setData] = useState([]);
    useEffect(()=>{
        let get_url = 'http://127.0.0.1:8000/Task/tasks/';
        axios.get(get_url)
        .then((resp)=>{
            console.log(resp.data)
            setData(resp.data)
        }).catch((error)=>{
            console.log(error)
        })
    },[])
    return (
        <div>
            <h1>This details are from Backend API</h1>
            {
                data.map((task)=>{
                    return <TaskComponent task_title = {task.title} task_description = {task.description} task_deadline = {task.deadline} task_status = {task.status} task_priority = {task.priority} task_created = {task.created_at}/>
                })
            }
        </div>
    );
}
export default TrailTask;