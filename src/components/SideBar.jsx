import { Link } from "react-router-dom";
function SideBar(){
    return (
        <aside>
            <ul>
                <li><Link to='/dashboard'>Dashboard</Link></li>
                <li><Link to='/add task'>Add Task</Link></li>
                <li><Link to='/view tasks'>All Tasks</Link></li>
                <li><Link to='edit task'>Edit Task</Link></li>
                <li><Link to='/delete task'>Delete Task</Link></li>
            </ul>
        </aside> 
    );
}
export default SideBar;