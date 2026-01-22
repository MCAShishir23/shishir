import { Link } from "react-router-dom"
import "./dash.scss"
import CommonLodding from "../../Component/CommonLodding"

const Dashboard = () => {
  return (
    <div className="content">
      <table
        width="100%"
        border={0}
        cellSpacing={0}
        cellPadding={0}
        style={{ backgroundColor: "#FFF" }}
      >
        <tbody>
          <tr>
            <td>
              <table
                width="100%"
                border={0}
                cellSpacing={0}
                cellPadding={0}
                tabIndex={0}
              >
                <tbody>
                  <tr>
                    <td align="center">&nbsp;</td>
                  </tr>
                  <tr>
                    <td align="center">
                      <Link to="/inplay">
                        <img
                          src="/img/crick.png"
                          alt=""
                          width={112}
                          height={112}
                        />
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td height={25} align="center" className="GameList">
                      <Link
                        to="/inplay"
                        style={{ color: "#000000" }}
                        className="tital_name_dash"
                      >
                        In Play
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
            <td>
              <table width="100%" border={0} cellSpacing={0} cellPadding={0}>
                <tbody>
                  <tr>
                    <td align="center">&nbsp;</td>
                  </tr>
                  <tr>
                    <td align="center">
                      <Link to="/casino">
                        <img
                          src="/img/casino.png"
                          alt=""
                          width={112}
                          height={112}
                        />
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td height={25} align="center" className="GameList">
                      <Link
                        style={{ color: "#000000" }}
                        to="/casino"
                        className="tital_name_dash"
                      >
                        Casino
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
          <tr>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
          </tr>
          <tr>
            <td>
              <table width="100%" border={0} cellSpacing={0} cellPadding={0}>
                <tbody>
                  <tr>
                    <td align="center">
                      <Link to="/complete">
                        <img
                          src="/img/CG1.jpg"
                          alt=""
                          width={112}
                          height={112}
                        />
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td height={25} align="center" className="GameList">
                      <Link
                        style={{ color: "#000000" }}
                        to="/complete"
                        className="tital_name_dash"
                      >
                        Complete Games
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
            <td>
              <table width="100%" border={0} cellSpacing={0} cellPadding={0}>
                <tbody>
                  <tr>
                    <td align="center">
                      <Link to="/profile">
                        <img
                          src="/img/Profile.png"
                          alt=""
                          width={112}
                          height={112}
                        />
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td height={25} align="center" className="GameList">
                      <Link
                        style={{ color: "#000000" }}
                        to="/profile"
                        className="tital_name_dash"
                      >
                        My Profile
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
          <tr>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
          </tr>
          <tr>
            <td>
              <table width="100%" border={0} cellSpacing={0} cellPadding={0}>
                <tbody>
                  <tr>
                    <td align="center">
                      <Link to="/ledger">
                        <img
                          src="/img/CL.png"
                          alt=""
                          width={112}
                          height={112}
                        />
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td height={25} align="center" className="GameList">
                      <Link
                        to="/ledger"
                        style={{ color: "#000000" }}
                        className="tital_name_dash"
                      >
                        My Ledger
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
            <td>
              <table width="100%" border={0} cellSpacing={0} cellPadding={0}>
                <tbody>
                  <tr>
                    <td align="center">
                      <Link to="/password">
                        <img
                          src="/img/CP.png"
                          alt=""
                          width={112}
                          height={112}
                        />
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <td height={25} align="center" className="GameList">
                      <Link
                        to="/password"
                        style={{ color: "#000000" }}
                        className="tital_name_dash"
                      >
                        Change Password
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
          <tr>
            <td>&nbsp;</td>
            <td>&nbsp;</td>
          </tr>
        </tbody>
      </table>
     
    </div>
  )
}

export default Dashboard
