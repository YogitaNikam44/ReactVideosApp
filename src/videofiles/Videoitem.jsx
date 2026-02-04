import React from 'react'
import style from './videos.module.css'
const Videoitem = (props) => { 
  let {item , setTitle , setVideo} = props 
  let {thumbnailUrl , title , videoUrl} = item  


  let changeVideo =()=>{
    setTitle(title)
    setVideo(videoUrl)
  }


  return (
     <main>
      <div>
        <img src={thumbnailUrl}  className={style.rightimg} onClick={changeVideo}/>
        <h2>{title}</h2>
      </div>
     </main>
  )
}

export default Videoitem