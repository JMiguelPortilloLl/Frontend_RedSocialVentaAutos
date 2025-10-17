import { FaFacebookSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaSquareGooglePlus } from "react-icons/fa6";
function Footer(){
    return(
        <>
<div className="bg-gray h-44 flex flex-col justify-between">
  <div className="ml-11">
    <p className="text-left text-white font-serif text-3xl py-3">Contáctanos</p>
    <ul className="flex items-center gap-10 p-2">
      <li><FaFacebookSquare style={{ width: "30px", height: "30px", color: "white" }} /></li>
      <li><FaTwitter style={{ width: "30px", height: "30px", color: "white" }} /></li>
      <li><FaInstagram style={{ width: "30px", height: "30px", color: "white" }} /></li>
      <li><FaSquareGooglePlus style={{ width: "30px", height: "30px", color: "white" }} /></li>
    </ul>
  </div>
  <div className="ml-auto mr-40  -mt-28">
  <button type="submit" className="bg-red text-white py-4 rounded-full  hover:bg-gray-700 w-64 transition-colors">
                  <a href="/login">Iniciar Sesion</a>  
                </button>
  </div>
  <div className="ml-auto mr-40  -mt-0">
  <button type="submit" className="bg-red text-white py-4 rounded-full  hover:bg-gray-700 w-64 transition-colors">
                  <a href="/registro">Registrate</a>  
                </button>
  </div>
  <div className="ml-11">
    <p className="text-white font-serif  py-1">&copy; 2024 Cars Web. Todos los derechos reservados.</p>
  </div>
</div>

        </>
    );
}
export default Footer;