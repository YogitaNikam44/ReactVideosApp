import Player from './Player'
import Videoitem from './Videoitem'
import style from './videos.module.css'
import { useState , useEffect } from 'react'
import axios from 'axios'

const Videos = () => { 
    let [state , setState] = useState([])
    let [video, setVideo] = useState("http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4")
    let [title , setTitle] = useState("Big Buck Bunny")

    useEffect(()=>{
      axios.get("http://localhost:4000/videos") 
      .then((response)=>{
          console.log(response.data); 
          setState(response.data)
      })
    },[])

  return (
    <main className={style.videoBlock}>
      <aside className={style.left}>
        <Player video={video} title={title}/>
      </aside>
      <aside className={style.right}> 
         {
          state.map((item)=>{
            return <Videoitem key={item.id} item={item} setTitle={setTitle} setVideo={setVideo}/>
          })
         }
      </aside>
    </main>
  )
}

export default Videos