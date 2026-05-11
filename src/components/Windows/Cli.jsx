import React from 'react'
import Macwindow from './Macwindow'
import Terminal from 'react-console-emulator'
import "./cli.scss"

function Cli({windowName, setwindowstate}) {
  const commands = {
  echo: {
    description: 'Echo a passed string.',
    usage: 'echo <string>',
    fn: (...args) => args.join(' ')
  },

  ls: {
    description: 'List all available commands.',
    usage: 'ls',
    fn: () => `
about
contact
skills
projects
experience
education
resume
socials
testimonials
clear
`
  },

  about: {
    fn: () => `
Hi 👋 I'm Aryan Hapani

Frontend Developer specialized in React.js.
I love building clean UI, smooth UX,
and interactive web applications.

Currently learning MERN stack 🚀
`
  },

  contact: {
    fn: () => `
📧 Email    : aryan.hapani@gmail.com
📍 Location : India
💼 Open to  : Internships / Freelance
`
  },

  skills: {
    fn: () => `
Frontend:
- HTML5, CSS3, JavaScript (ES6+)
- React.js, Context API
- Tailwind CSS, SCSS

Tools:
- Git, GitHub
- VS Code, Postman
- Vite, npm
`
  },

  projects: {
    fn: () => `
1️⃣ React Portfolio Terminal
   - Terminal-style personal portfolio
   - Built with React & react-console-emulator

2️⃣ Cricbuzz Clone
   - Live cricket score UI
   - React + public cricket API

3️⃣ E-Commerce UI
   - Product listing & cart UI
   - React Context API
`
  },

  experience: {
    fn: () => `
Frontend Developer (Fresher)

• Hands-on practice with real-world projects
• Strong understanding of React fundamentals
• API integration and state management
`
  },

  education: {
    fn: () => `
Bachelor's Degree (Pursuing)
Computer Science / IT

Focused on Web Development & Programming
`
  },

  resume: {
    fn: () => `
📄 Resume:
Download: aryan_hapani_resume.pdf

(Replace with Google Drive link later)
`
  },

  socials: {
    fn: () => `
GitHub   : github.com/aryanhapani
LinkedIn : linkedin.com/in/aryanhapani
Twitter  : twitter.com/aryanhapani
`
  },

  testimonials: {
    fn: () => `
"Aryan has strong React fundamentals."
"Very passionate about frontend development."
"Quick learner with clean coding style."
`
  },

 
}


  return (
    <Macwindow windowName={windowName} setwindowstate={setwindowstate}>
      <div className="cli-window">
        <Terminal
          commands={commands}
          welcomeMessage="Welcome to Aryan's React Terminal 🚀"
          promptLabel="AryanHapani:~$"
          promptLabelStyle={{ color: '#00ff00' }}
        />
      </div>
    </Macwindow>
  )
}

export default Cli
