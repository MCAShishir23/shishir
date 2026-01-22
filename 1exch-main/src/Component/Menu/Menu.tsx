import Marquee from "react-fast-marquee"
import "./menu.scss"
import { Link } from "react-router-dom"

const Menu = () => {
  return (
    <div className="menu_marqueee">
      <ul className="navMain">
        <li className="active">
          <Link to="#"
          className="mar_head"
            style={{
              background:
                "linear-gradient(90.01deg, #000428 .01%, #004e92 99.99%)",
            }}
          >
            <Marquee>
              प्रिय ग्राहक एडवांस सेशन और टॉस का रेट चालू है धन्यवाद{" "}
            </Marquee>
          </Link>
        </li>
      </ul>
    </div>
  )
}

export default Menu
