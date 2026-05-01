import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
//import './App.css'
import Inputbox from './components/Inputbox.jsx';
import Button from './components/Button.jsx';

function App() {
  const [count, setCount] = useState(0)
  const [mail,setMail] = useState("")
  const [pass,setPass] = useState("")
  const [error, setError] = useState("")
  const [success,setSuccess] = useState("")
  

function handleMail(event){
  setMail(event.target.value)
}
function handlePass(event){
  setPass(event.target.value)
}
function handleLogin() {
  if (!mail || !pass) {
    setError("Both fields are required.");
    setSuccess("");
  } 
  else if (pass.length < 8){
    setError("Password must be more than 8 characters");
    setSuccess("");
  } 
else {
    setSuccess("Login Successful");
    setError("");
  }

    
}
  return (
    <>
    <div className='flex flex-col items-center justify-center h-screen'>
      <Inputbox type="text" value={mail} onChange={handleMail} placeholder="username/phone/email"/>
      <Inputbox type="password" value={pass} onChange={handlePass} placeholder="password"/>
         
      {<p className="text-red-500">{error}</p>}
      {<p className="text-green-500">{success}</p>}
      
      <Button handleLogin={handleLogin}/>
      
         <p className='text-blue-500'>forgot password?</p>
       
 

     </div>
     
    </>
  )
}

export default App
