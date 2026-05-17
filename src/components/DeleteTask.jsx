import '../css/DeleteTask.css';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useContext } from 'react';
import { myContext } from './MainPage';
import { useNavigate } from 'react-router-dom';
function DeleteTask(){
    let [id,setId] = useState('');
    let [title,setTitle] = useState('');
    let [description,setDescription] = useState('');
    let [deadline,setDeadline] = useState('');
    let [status,setStatus] = useState('');
    let [priority,setPriority] = useState('');
    let [created_at,setCreated_at] = useState('');
    let [loggedin,setLoggedin] = useContext(myContext)
    let navigate = useNavigate();
    useEffect(()=>{
        if (loggedin == false){
            navigate('/login')
            return;
            }
    },[])
    let getdata = ()=>{
        if (!id){
            alert('Please enter Task id to delete!.')
            return;
        }
        axios.get(`http://127.0.0.1:8000/Task/update_task/${id}/`)
        .then((resp)=>{
            let data = resp.data;
            setTitle(data.title);
            setDescription(data.description);
            setDeadline(data.deadline);
            setStatus(data.status);
            setPriority(data.priority);
            setCreated_at(data.created_at);
        }).catch((error)=>{
            alert('Your id is incorrect pls enter correct id??')
            console.log(error)
        })
    }
    let deletedata = ()=>{
        if (!window.confirm('Are you sure want to delete this task??')) return;
        axios.delete(`http://127.0.0.1:8000/Task/update_task/${id}/`)
        .then((resp)=>{
            alert('Task deleted successfully please check..')
            setTitle('');
            setDescription('');
            setDeadline('');
            setStatus('');
            setPriority('');
            setCreated_at('');
            console.log(resp);
        }).catch((error)=>{
            alert('Failed to delete this Task..')
            console.log(error)
        })
    }
    return (
        <div className="deletetask">
            <h1>Here u delete tasks which u actually don't want?..</h1>
            <input type="text" value={id} onChange={(event)=>setId(event.target.value)} placeholder='enter id??'/>
            <br />
            <button onClick={getdata}>Get data</button><br />
            <div className='deleteform'>
                <label>
                    Title:
                    <input type="text" value={title} placeholder='here comes title'/>
                </label><br />
                <label>
                    Description:
                    <input type="text" value={description} placeholder='here comes description'/>
                </label><br />
                <label>
                    Deadline:
                    <input type="text" value={deadline} placeholder='here comes deadline'/>
                </label><br />
                <label>
                    Status:
                    <input type="text" value={status} placeholder='here comes status'/>
                </label><br />
                <label>
                    Priority:
                    <input type="text" value={priority} placeholder='here comes priority'/>
                </label><br />
                <label>
                    created_at:
                    <input type="text" value={created_at} placeholder='here comes when it is created'/>
                </label><br />
                <label>
                    <button onClick={deletedata}>Delete Task</button>
                </label>
            </div>
        </div>
    );
}
export default DeleteTask;