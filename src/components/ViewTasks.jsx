import axios from "axios";
import { useState, useEffect } from "react";
import TaskComponent from "./TaskComponent";
import { useContext } from "react";
import { myContext } from "./MainPage";
import { useNavigate } from "react-router-dom";

function ViewTasks() {

    let [data, setData] = useState([]);
    let [search, setSearch] = useState('');
    let [loggedin,setLoggedin] = useContext(myContext)
    let navigate = useNavigate();

    useEffect(() => {
        if (loggedin == false){
            navigate('/login')
        }

        axios.get('http://127.0.0.1:8000/Task/tasks/',{
            headers : {
                "Authorization" : "Token "+localStorage.getItem('token')
            }
        })
        .then((resp) => {
            console.log(resp.data);
            setData(resp.data);
        })
        .catch((error) => {
            console.log(error);
        });

    }, []);

    return (
        <div>
            <h1>Here u can see what the tasks are & the information...</h1>
            <input
                type="text"
                placeholder="🔍 Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                    padding: "10px",
                    width: "300px",
                    marginBottom: "20px",
                    borderRadius: "8px",
                    border: "1px solid gray"
                }}
            />
            {
                data
                .filter((task)=>
                    task.status.toLowerCase().includes(search.toLowerCase())
                )
                .map((task) => {
                    return (
                        <TaskComponent
                            key={task.id}
                            task_title={task.title}
                            task_description={task.description}
                            task_deadline={task.deadline}
                            task_status={task.status}
                            task_priority={task.priority}
                            task_created={task.created_at}
                        />
                    );
                })
            }
        </div>
    );
}

export default ViewTasks;