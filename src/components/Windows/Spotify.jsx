import React from 'react'
import Macwindow from './Macwindow'
import "./Spotify.scss"

function Spotify({windowName, setwindowstate}) {
  return (
    <Macwindow width='40vw' windowName={windowName} setwindowstate={setwindowstate}>
      <div className='spotify-window'>
        <iframe
          data-testid="embed-iframe"
          style={{ borderRadius: "12px" }}
          src="https://open.spotify.com/embed/playlist/5muSk2zfQ3LI70S64jbrX7?utm_source=generator&theme=0"
          width="100%"
          height="352"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        ></iframe>
      </div>
    </Macwindow>
  )
}

export default Spotify
