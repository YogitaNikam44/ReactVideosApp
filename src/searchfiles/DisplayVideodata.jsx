import display from './display.module.css'

const DisplayVideodata = (props) => {
  // console.log(props);
  let {videos} = props 
  console.log(videos);
  let {title , author } = videos 
  return (
    <section className={display.videoinfo}>
       <h2>Title : {title}</h2>
       <h2>Author : {author}</h2>
    </section>
  )
}

export default DisplayVideodata