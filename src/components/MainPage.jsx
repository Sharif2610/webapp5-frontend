//import TrailTask from "./TrailTask";
//import TaskComponent from "./TaskComponent";
import AddTask from "./AddTask";
import ViewTasks from "./ViewTasks";
import UpdateTask from "./UpdateTask";
import DeleteTask from "./DeleteTask";
import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import Dashboard from "./Dashboard";
import Login from "./Login";
import { createContext,useState } from "react";
export const myContext = createContext();
function MainPage(){
    /*HERE I HAVE USED THIS BECAUSE WHEN EVER I RELOAD IT IS LOGGING OUT FOR THAT*/
    let [loggedin,setLoggedin] = useState(
        !!localStorage.getItem('token')
    )
    return (
        <main>
        <myContext.Provider value={[loggedin,setLoggedin]}>
            <Routes>
                <Route path="/login" element={<Login/>}/>
                <Route path="/dashboard" element={<Dashboard/>}/>
                <Route path="/add task" element={<AddTask/>}/>
                <Route path="/view tasks" element={<ViewTasks/>}/>
                <Route path="/edit task" element={<UpdateTask/>}/>
                <Route path="/delete task" element={<DeleteTask/>}/>
            </Routes>
        </myContext.Provider>
        </main>
    );
}
export default MainPage;
