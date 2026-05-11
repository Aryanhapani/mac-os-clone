import React,{useEffect} from 'react'
import Markdown from 'react-markdown'
import { useState } from 'react'
import Macwindow from './Macwindow'
import "./note.scss"
import SyntaxHighlighter from 'react-syntax-highlighter';
import { atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';


function Note({windowName, setwindowstate}) {


    const [markdown, setmarkdown] = useState(null)

    useEffect(()=>{
        fetch('note.txt')
        .then(res=>res.text())
        .then(text=>setmarkdown(text))
    },[])
  return (
    <Macwindow windowName={windowName} setwindowstate={setwindowstate}>
        <div className="note-window">
            {markdown?<SyntaxHighlighter language='typescript' style={atelierDuneDark}>{markdown}</SyntaxHighlighter>:<p>loading..</p>}
        </div>
    </Macwindow>
  )
}

export default Note