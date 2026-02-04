import React, { useState , useEffect} from 'react'
import axios from '../modifiedaxios'
import { useParams , useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const EditInfo = () => { 

  let data = useParams() //returns an object 
  console.log(data); //{id : "1"}
  let {id} = data 
   
  let navigate = useNavigate()  

  let [state , setState] = useState({
    title : "",
    thumbnailUrl : "",
    author: "",
    videoUrl: "",
    description: "",
    subscriber: "",
  })
  let {title , thumbnailUrl , author , videoUrl , description, subscriber } = state 

  let handleChange = (e)=>{
    let {name , value} = e.target 
    setState({...state , [name]:value})
  } 

  useEffect(()=>{
     axios.get(`/videos/${id}`)
     .then((response)=>{
        console.log(response.data);
        setState(response.data)
     })
  },[])
   
  let handleSubmit = (e)=>{
    e.preventDefault()
    let payload = state 
    axios.put(`/videos/${id}`, payload)
    navigate("/videodata")
    toast.success("Data is successfully updated!")
  }
  return (
     <main className="content">
      <h1>EditInfo</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            placeholder="Enter title of video"
            name="title"
            value={title}
          onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>ThumbnailUrl</label>
          <input
            type="text"
            placeholder="Enter thumbnailurl of video"
            name="thumbnailUrl"
            value={thumbnailUrl}
          onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Author</label>
          <input
            type="text"
            placeholder="Enter author of video"
            name="author"
            value={author}
          onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Videourl</label>
          <input
            type="text"
            placeholder="Enter videourl of video"
            name="videoUrl"
            value={videoUrl}
          onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <input
            type="text"
            placeholder="Enter description of video"
            name="description"
            value={description}
          onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Subscriber</label>
          <input
            type="text"
            placeholder="Enter subscribers of video"
            name="subscriber"
            value={subscriber}
           onChange={handleChange}
           />
        </div>

        <button>Edit videodata</button>
      </form>
    </main>
  )
}

export default EditInfo