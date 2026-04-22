import error from "../images/error.jpg"

export default function PageNotFound() {
  return (
    <>
        <div className="home" style={{ backgroundImage: `url(${error})`, height:'70vh', width:"99vw" }}></div>
    </>
  )
}
