import {useRef, useState} from 'react'
import style from './videos.module.css'

const Player = (props) => {
  let {video , title} = props  

    let videoRef = useRef()
      console.log(videoRef); //{current: undefined}
      
    let [play , setPlay] = useState(true) // to play/pause the video
    let [muteVideo , setMuteVideo] = useState(true) //to mute/unmute the video

    let playOrpause = ()=>{
      videoRef.current.autoplay = true 
      if(play === true) {
         videoRef.current.play()
      } else {
         videoRef.current.pause() 
      }
      setPlay(!play) // true => false , false => true 
    } 

    let muteOrunmute = ()=>{
         videoRef.current.muted = muteVideo  //true
         setMuteVideo(!muteVideo)   // true => false 
    }

  return (
    <main className={style.bigContainer}>
      <h1>Video Player</h1> 
      <video src={video} ref={videoRef} className={style.leftVideo} onClick={playOrpause}></video>
      <h2>{title}</h2> 
      <button onClick={()=>{  
         videoRef.current.autoplay = true 
        videoRef.current.play()}} className={style.btn}>Play</button>
      <button onClick={()=>videoRef.current.pause()} className={style.btn}>Pause</button>
      <button onClick={muteOrunmute} className={style.btn}>{muteVideo ? "Mute" : "Unmute"}</button>
    </main>
  )
}

export default Player