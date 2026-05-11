import React from 'react'
import {Rnd} from 'react-rnd'
import "./window.scss"


function Macwindow({children,height='55vh',width='50vw',windowName,setwindowstate}) {
  return (
    <Rnd
    default={{
      width:width,
      height:height,
      x:300,
      y:100
    }}
    >
        <div className="window">
   <div className="nav">
    <div className="dots">
        <div onClick={()=>setwindowstate(state=>({...state,[windowName]:false}))} className="dot red"></div>
        <div className="dot yellow"></div>
        <div className="dot green"></div>
    </div>

    <div className="title"><p>Aryan hapani - zsh</p></div>
   </div>
   <div className="main-content">
    {children}
   </div>
   </div>
    </Rnd>
  )
}

export default Macwindow;