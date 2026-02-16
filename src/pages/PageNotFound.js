import Ui from "../layout/Ui"
import error from "../images/error.jpg"

export default function PageNotFound() {
  return (
    <Ui>
        <div className="home" style={{ backgroundImage: `url(${error})`, height:'70vh', width:"99vw" }}></div>
    </Ui>
  )
}
