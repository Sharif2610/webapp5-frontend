import  { useEffect,useState} from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useContext } from "react";
import { myContext } from "./MainPage";
import { useNavigate } from "react-router-dom";
import '../css/Logout.css';
function Dashboard() {
  let [tasks, setTasks] = useState([]);
  let [loggedin,setLoggedin] = useContext(myContext);
  let navigate = useNavigate();

  // Fetch Tasks
  useEffect(() => {
    if (loggedin == false){
      navigate('/login')
      return;
    }
    axios
      .get("http://127.0.0.1:8000/Task/tasks/")
      .then((resp) => {
        setTasks(resp.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  // Counts
  let totalTasks = tasks.length;

  let completedTasks = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  let pendingTasks = tasks.filter(
    (task) => task.status === "pending"
  ).length;

  // Overdue Logic
  let overdueTasks = tasks.filter((task) => {
    let today = new Date();
    let deadline = new Date(task.deadline);

    return (
      deadline < today &&
      task.status !== "completed"
    );
  }).length;
  let logout = ()=>{
    let confirmLogout = window.confirm(
      "Are you sure want to logout?"
    );
    if (confirmLogout){
      localStorage.removeItem('token');
      setLoggedin(false);
      navigate('/login');
    }
  }

  return (
    <><div className="logout">
      <button onClick={logout}>LogOut</button>
    </div>
    <div style={styles.container}>

      <div style={styles.main}>

        {/* Navbar */}
        <div style={styles.navbar}>

          <h1>Dashboard</h1>

          {/* Add Task Button */}
          <Link to="/add task" style={styles.link}>
            <button style={styles.button}>
              + Add Task
            </button>
          </Link>

        </div>

        {/* Cards */}
        <div style={styles.cardsContainer}>

          <div style={styles.card}>
            <h3>Total Tasks</h3>
            <p style={styles.number}>{totalTasks}</p>
          </div>

          <div style={styles.card}>
            <h3>Completed</h3>
            <p style={styles.number}>{completedTasks}</p>
          </div>

          <div style={styles.card}>
            <h3>Pending</h3>
            <p style={styles.number}>{pendingTasks}</p>
          </div>

          <div style={styles.card}>
            <h3>Overdue</h3>
            <p style={styles.number}>{overdueTasks}</p>
          </div>

        </div>

        {/* Recent Tasks */}
        <div style={styles.section}>

          <h2>Recent Tasks</h2>

          <table style={styles.table}>

            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Priority</th>
                <th>Deadline (YY-MM-DD)</th>
              </tr>
            </thead>

            <tbody>

              {tasks.map((task) => (
                <tr key={task.id}>

                  <td>{task.title}</td>

                  <td
                    style={{
                      color:
                        task.status === "completed"
                          ? "green"
                          : task.status === "pending"
                          ? "red"
                          : "orange",
                      fontWeight: "bold",
                    }}
                  >
                    {task.status}
                  </td>

                  <td>{task.priority}</td>

                  <td>{task.deadline}</td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div></>
  );
}

const styles = {

  container: {
    display: "flex",
    background: "#f4f7fc",
    fontFamily: "Arial",
  },

  main: {
    flex: 1,
    padding: "20px",
    marginLeft: "50px",
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },

  button: {
    padding: "12px 20px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "bold",
  },

  link: {
    textDecoration: "none",
  },

  cardsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
    marginBottom: "30px",
  },

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  number: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "#2563eb",
  },

  section: {
    background: "white",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "30px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
  },

};

export default Dashboard;