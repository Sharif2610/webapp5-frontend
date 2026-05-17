import '../css/Login.css';
import {  useRef } from 'react';
import axios from 'axios';
import { useContext } from 'react';
import { myContext } from './MainPage';
import { useNavigate } from 'react-router-dom';
function Login(){
    let unameref = useRef();
    let pwdref = useRef();
    let [loggedin,setLoggedin] = useContext(myContext)
    let navigate = useNavigate();
    let checkuser = ()=>{
        let credentials = {
            "username" : unameref.current.value,
            "password" : pwdref.current.value
        }
        let login_url = 'http://127.0.0.1:8000/Task/login/'
        axios.post(login_url,credentials)
        .then((resp)=>{
            console.log(resp)
            localStorage.setItem('token',resp.data.token)
            setLoggedin(true);
            navigate("/dashboard");
        }).catch((error)=>{
            console.log(error)
        })
    }
    return (
        <div className="login">
            <h1>Please login🔒?</h1>
            <label>
                <input type="text" ref={unameref} placeholder='username'/>
            </label><br />
            <label>
                <input type="password" ref={pwdref} placeholder='password'/>
            </label><br />
            <button onClick={checkuser}>Login</button>
        </div>
    );
}
export default Login;