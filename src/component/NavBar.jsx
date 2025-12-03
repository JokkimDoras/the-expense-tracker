import { FaUserCircle } from "react-icons/fa";
import { CiLight } from "react-icons/ci";
import { CiDark } from "react-icons/ci";



export default function NavBar ({theme,toggleTheme}) {

  const handleClick = () => {
    toggleTheme();
  }

    return <div className="navbar-header">
            <h3>MoneyTrack</h3>
       <div>
        {theme? <CiLight size={30} className="theme" onClick={handleClick}/>:<CiDark size={30} className="theme" onClick={handleClick}/>}
     <FaUserCircle size={30}/>
       </div>
    </div>
}