import axios from 'axios';
import '../css/UpdateTask.css';
import { useEffect, useState } from 'react';
import { useContext } from 'react';
import { myContext } from './MainPage';
import { useNavigate } from 'react-router-dom';
function UpdateTask() {
    const [id, setId] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [deadline, setDeadline] = useState('');
    const [status, setStatus] = useState('');
    const [priority, setPriority] = useState('');
    const [created_at, setCreated_at] = useState('');
    const [loggedin,setLoggedin] = useContext(myContext)
    const navigate = useNavigate();

    const [loaded, setLoaded] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(()=>{
        if (loggedin == false){
            navigate('/login')
            return;
            }
    },[])
    // ✅ GET DATA
    const getdata = () => {
        if (!id) {
            alert("Please enter Task ID");
            return;
        }

        setLoading(true);

        axios.get(`http://127.0.0.1:8000/Task/update_task/${id}/`,{
            headers : {
                "Authorization" : "Token "+localStorage.getItem('token')
            }
        })
            .then((resp) => {
                const data = resp.data;

                setTitle(data.title || '');
                setDescription(data.description || '');
                setDeadline(data.deadline ? data.deadline.split("T")[0] : '');
                setStatus(data.status || '');
                setPriority(data.priority || '');
                setCreated_at(data.created_at ? data.created_at.split("T")[0] : '');

                setLoaded(true);
            })
            .catch((error) => {
                console.error(error);
                alert("Failed to fetch task");
            })
            .finally(() => {
                setLoading(false);
            });
    };
    
    // ✅ UPDATE DATA
    const updateTask = (event) => {
        event.preventDefault();

        const updatedData = {
            title,
            description,
            deadline,
            status,
            priority,
            created_at
        };

        axios.put(
            `http://127.0.0.1:8000/Task/update_task/${id}/`,
            updatedData,{
                headers : {
                    "Authorization" : "Token "+localStorage.getItem('token')
                }
            }
        )
        .then((resp) => {
            alert("Task updated successfully!");
            console.log(resp);
        })
        .catch((error) => {
            console.error(error);
            alert("Update failed");
        });
    };

    return (
        <div className='getdata'>
            <h1>Update Task</h1>

            {/* ✅ ID INPUT */}
            <input
                type="text"
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder="Enter Task ID"
            />

            <button onClick={getdata}>Get Data</button>

            {/* ✅ LOADING */}
            {loading && <p>Loading...</p>}

            {/* ✅ TABLE */}
            {loaded && (
                <>
                    <table className="task-table">
                        <thead>
                            <tr>
                                <th>Field</th>
                                <th>Value</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr>
                                <td>Title</td>
                                <td>
                                    <input
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                    />
                                </td>
                            </tr>

                            <tr>
                                <td>Description</td>
                                <td>
                                    <input
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    />
                                </td>
                            </tr>

                            <tr>
                                <td>Deadline</td>
                                <td>
                                    <input
                                        type="date"
                                        value={deadline}
                                        onChange={(e) => setDeadline(e.target.value)}
                                    />
                                </td>
                            </tr>

                            <tr>
                                <td>Status</td>
                                <td>
                                    <select value={status} onChange={(e) => setStatus(e.target.value)}>
                                        <option value="pending">Pending</option>
                                        <option value="in_progress">In Progress</option>
                                        <option value="completed">Completed</option>
                                    </select>
                                </td>
                            </tr>

                            <tr>
                                <td>Priority</td>
                                <td>
                                    <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                                        <option value="low">Low</option>
                                        <option value="medium">Medium</option>
                                        <option value="high">High</option>
                                    </select>
                                </td>
                            </tr>
                            <tr>
                                <td>Created At</td>
                                <td>
                                    <input
                                        type="date"
                                        value={created_at}
                                        onChange={(e) => setCreated_at(e.target.value)}
                                    />
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    {/* ✅ UPDATE BUTTON */}
                    <button
                        className="update-btn"
                        onClick={updateTask}
                        disabled={!loaded}
                    >
                        Update Task
                    </button>
                </>
            )}
        </div>
    );
}

export default UpdateTask;