import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sign_In from './Templates/Sign_in'
import { AuthProvider } from './context/AuthContext.jsx';
import Sign_Up from './Templates/Sign_up.jsx'
import Home from './Templates/Home.jsx'
import Admin from './Templates/AdminPanel.jsx'




function App() {
  return (
     <AuthProvider>
      <BrowserRouter>
        <Routes>
    
           <Route path='/' element={<Sign_In/>} />
           <Route path='/sign_up' element={<Sign_Up/>} />
           <Route path='/home' element={<Home/>}/>
           <Route path='/admin' element={<Admin/>}/>
           
        </Routes>
      </BrowserRouter>
</AuthProvider>
  );
}

export default App;


/// 