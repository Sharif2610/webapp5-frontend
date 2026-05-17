import './App.css';
import Header from './components/Header';
import SideBar from './components/SideBar';
import Footer from './components/Footer';
import MainPage from './components/MainPage';
function App(){
  return (
    <div className='app'>
        <Header/>
        <SideBar/>
        <MainPage/>
        <Footer/>
    </div>
  );
}
export default App
