import { Link, useNavigate } from "react-router-dom"
import Menu from "../Menu/Menu"
import "./header.scss"
import {
  useGetUserBalanceQuery,
  useLogOutMutation,
} from "../../../store/service/userServices/userServices"
import snackbarUtil from "../../utils/Snackbar"

const Header = () => {
  const [logOut, { data }] = useLogOutMutation()
  const token = localStorage.getItem("client-token")
  const userId = localStorage.getItem("userId")
  const { data: userBalance } = useGetUserBalanceQuery(undefined, {
    pollingInterval: 1000,
    refetchOnMountOrArgChange: true,
    skip: !token,
  })
  const navigator = useNavigate()
  const handleLogOut = () => {
    logOut()
    localStorage.clear()
    navigator("/login")
    snackbarUtil.success("Logout Successfull")
  }

  return (
    <div className="hedaer_main">
      <table
        width="100%"
        border={0}
        cellSpacing={0}
        cellPadding={0}
        className="main-header"
        style={{ border: "#ffffff solid 1.5px" }}
      >
        <tbody>
          <tr>
            <td width={69.25}>
              <Link to="/profile">
                <img src="/img/betguru.png" alt="" className="profile_img" />
              </Link>
            </td>
            {/**/}
            <td
              align="left"
              className="FontTextWhite ng-star-inserted"
              style={{ verticalAlign: "center" }}
            >
              <div className="profile_picture_name">
                <h1
                  style={{
                    textTransform: "uppercase",
                  }}
                >
                  {userId}
                </h1>
              </div>
              <div className="profile_coin">
                <p>
                  Coins :{" "}
                  <label>{userBalance?.data?.balance?.toFixed(2)}</label>
                </p>
              </div>
              <div>
                <p style={{ fontSize: "xx-small", margin:0, fontWeight:700 }}>
                  
                  Used Coin :
                  <span>
                    <b>0</b>
                  </span>
                </p>
              </div>
              <div>
                <p style={{ fontSize: "xx-small", margin:0, fontWeight:700 }}>
                  Session P/M :
                  <span>
                    <b>0</b>
                  </span>
                </p>
              </div>
            </td>
            {/**/}
            <td width={55} className="FontTextWhite" onClick={handleLogOut} style={{ padding: "6px" }}>
              <div>
                <Link to="#">
                  <img src="/img/LGTop.png" alt="" width={40} height={40} />
                </Link>
              </div>
              <Link
                to="#"
                style={{ color: "white" }}
                className="logout_btn"
                
              >
                Logout
              </Link>
            </td>
          </tr>
          <tr>
            <td colSpan={2} />
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default Header
