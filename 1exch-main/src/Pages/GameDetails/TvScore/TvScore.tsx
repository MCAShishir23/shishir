import React from "react"
import { Link } from "react-router-dom"

const TvScore = () => {
  return (
    <>
      <div className="menu text-center">
        <ul className="navMain">
          <li className="active">
            <Link to="#" className="active text-center">
              <img src="/img/tv.png" style={{ width: 23 }} alt="tv" /> Show
              Tv{" "}
            </Link>
          </li>
        </ul>
      </div>
      {/* <div id="tvFrame" className="text-center">
        <iframe
          title="demo"
          width="100%"
          height="250"
          src="https://e765432.xyz/static/48efac116d4775729d8ee0cda4a0361df3d3c89b/getdata.php?chid=7103&amp;ip=152.56.135.192"
        ></iframe>
      </div> */}
    </>
  )
}

export default TvScore
