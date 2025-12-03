import NavBar from "./component/NavBar";
import Page from './component/Page';
import Transaction from './component/Transaction';
import './index.css'
import { useState,useEffect } from "react";


export default function App () {
  const[theme,setTheme]=useState(false)
  const toggleTheme = () => {
    setTheme(!theme)
  }

const userData = async() => {
  const response = await fetch('http://localhost:3000/users')
  const data = await response.json();
  console.log(data) 
}
  useEffect(() => {
userData();
  },[])
  let BG ='';
  let color='';
  if(theme){
    BG='#121212'
    color='white'
  }else{
    BG='#f7f7f7';
    color='black'
  }
  return <div style={{background:BG,color}} className="app-root">
    <div  className="app-navbar">
      <NavBar theme={theme} toggleTheme={toggleTheme}/>
    </div>
    <div className="app-page-transaction">
      <Page/>
      <Transaction className='form'/>
    </div>
  </div>
}