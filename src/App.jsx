import React,{useState} from 'react'
import './app.scss'
import Dock from './components/Dock'
import Nav from './components/Nav'
import Github from './components/Windows/Github'
import Note from './components/Windows/Note'
import Resume from './components/Windows/Resume'
import Spotify from './components/Windows/Spotify'
import Cli from './components/Windows/Cli'
import { github } from 'react-syntax-highlighter/dist/esm/styles/hljs'



function App() {

  const [windowstate, setwindowstate] = useState({
    github: false,
    note: false,
    resume: false,
    spotify: false,
    cli: false
  })
  return (
    <main>
      <Nav />
      <Dock windowstate={windowstate} setwindowstate={setwindowstate}/>

       {windowstate.github && <Github windowName="github"  setwindowstate={setwindowstate} />}

       {windowstate.note && <Note windowName="note"  setwindowstate={setwindowstate} />}

       {windowstate.resume && <Resume windowName="resume"  setwindowstate={setwindowstate} />}

       {windowstate.spotify && <Spotify windowName="spotify"   setwindowstate={setwindowstate}/>}

       {windowstate.cli && <Cli windowName="cli"  setwindowstate={setwindowstate} />}
     
    </main>
  )
}

export default App