import axios from 'axios';
import '../css/AddTask.css';
import { useState,useEffect } from 'react';
import { useContext } from 'react';
import { myContext } from './MainPage';
import { useNavigate } from 'react-router-dom';
function AddTask(){
    let [title,setTitle] = useState('');
    let [description,setDescription] = useState('');
    let [deadline,setDeadline] = useState('');
    let [status,setStatus] = useState('pending');
    let [priority,setPriority] = useState('low');
    let [created_at,setCreated_at] = useState('');
    let [loggedin,setLoggedin] = useContext(myContext)
    let navigate = useNavigate();
    useEffect(()=>{
        if (loggedin == false){
            navigate('/login')
            return;
            }
    },[])
    let handledata = (e)=>{
        e.preventDefault()
        let data = {title,description,deadline,status,priority,created_at}
        axios.post('http://127.0.0.1:8000/Task/tasks/',data,{
            headers : {
                "Authorization" : "Token "+localStorage.getItem('token')
            }
        })
        .then((resp)=>{
            alert('Task is added successfully');
            setTitle('');setDescription('');setDeadline('');setStatus('');setPriority('');setCreated_at('');
            console.log(resp.data)
        }).catch((error)=>{
            console.log(error)
        })
    }
    return (
        <div>
            <h1>This for adding the NewTasks...</h1>
            <div className="addtask">
                <form onSubmit={handledata}>
                    <p>Title</p>
                    <input type="text" value={title} onChange={(e)=>setTitle(e.target.value)} required/>
                    <p>Description</p>
                    <input type="text" value={description} onChange={(e)=>setDescription(e.target.value)} required/>
                    <p>Deadline</p>
                    <input type="date"value={deadline} onChange={(e)=>setDeadline(e.target.value)} required/>
                    <select value={status} onChange={(e)=>setStatus(e.target.value)} required>
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>
                    <p>Priority</p>
                    <select value={priority} onChange={(e)=>setPriority(e.target.value)} required>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                    <p>Created_at</p>
                    <input type="date" value={created_at} onChange={(e)=>setCreated_at(e.target.value)} required/>
                    <button type='submit'>Add Task</button>
                </form>
            </div>
        </div>
    );
}
export default AddTask;