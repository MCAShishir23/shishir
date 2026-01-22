import { useEffect, useState } from "react"
import {
  useUpdateRateMutation,
  useUserProfileMutation,
} from "../../../store/service/userServices/userServices"
import BackBtn from "../../Component/BackBtn/BackBtn"
import moment from "moment"
import { Link } from "react-router-dom"
import snackbarUtil from "../../utils/Snackbar"


const Profile = () => {
  const [rateValue, setRateValue] = useState(0)
  const [trigger, { data: userData }] = useUserProfileMutation()
  const [updateRate, { data: updateRateInfo }] = useUpdateRateMutation()

  useEffect(() => {
    if (userData && userData?.data?.rateDifference) {
      setRateValue(userData?.data?.rateDifference)
    }
  }, [userData])

  useEffect(() => {
    trigger()
  }, [])

  const handleRateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRateValue(parseInt(e.target.value)) // Parse the value to an integer if needed
  }

  const handleUpadetRate = () => {
    updateRate({ rateDifference: rateValue })
  }

  useEffect(() => {
    if (updateRateInfo) {
      if (updateRateInfo?.status) {
        snackbarUtil.success(updateRateInfo?.message)
        trigger()
      } else {
        snackbarUtil.error(updateRateInfo?.message)
      }
    }
  }, [updateRateInfo])

  return (
    <>
      <BackBtn to="/main" name="BACK TO MAIN MENU" />
      <br />
      <table width="100%" border={0} cellSpacing={0} cellPadding={0} className="profile_main">
        <tbody>
          <tr>
            <td valign="top">
              <table width="100%" border={0} cellPadding={0} cellSpacing={0}>
                <tbody>
                  <tr>
                    <td align="left" valign="top">
                      <table
                        width="100%"
                        border={0}
                        cellSpacing={0}
                        cellPadding={0}
                      >
                        <tbody>
                          <tr>
                            <td
                              height={35}
                              align="center"
                              className="TeamCombo"
                              style={{ background: "#888399" }}
                            >
                              <p
                                style={{
                                  color: "#FFF",
                                  fontFamily: "Verdana, Geneva, sans-serif",
                                  fontSize: "13px",
                                  fontWeight: "bold",
                                  margin: 0,
                                }}
                              >
                                {" "}
                                RATE INFORMATION{" "}
                              </p>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td align="left" valign="top">
                      <table
                        width="100%"
                        border={0}
                        cellPadding={2}
                        cellSpacing={2}
                      >
                        <tbody>
                          <tr>
                            <td
                              height={35}
                              width="33%"
                              align="left"
                              className="FontTextBlue"
                              style={{
                                verticalAlign: "middle",
                                textAlign: "left",
                                paddingRight: 5,
                                background: "#FFFFFF",
                                fontSize:"13px",
                                fontWeight:"bold"
                              }}
                            >
                              Rate Difference :{" "}
                            </td>
                            <td
                              align="center"
                              width="33%"
                              className="FontTextBlue"
                              style={{
                                verticalAlign: "middle",
                                textAlign: "center",
                                paddingRight: 5,
                                background: "#FFFFFF",
                              }}
                            >
                              <select
                                name="rate"
                                value={rateValue}
                                onChange={handleRateChange}
                              >
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                                {/**/}
                              </select>
                            </td>
                            <td
                              align="center"
                              width="33%"
                              className="FontTextBlue"
                              style={{
                                verticalAlign: "middle",
                                textAlign: "center",
                                paddingRight: 5,

                                background: "#FFFFFF",
                              }}
                            >
                              <div
                                id="menu"
                                className="menu"
                                style={{ textAlign: "center" }}
                              >
                                <ul className="navMain">
                                  <li
                                    className="activeRate"
                                    onClick={handleUpadetRate}
                                  >
                                    <Link to="#">UPDATE</Link>
                                  </li>
                                </ul>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td
                      align="center"
                      valign="bottom"
                      style={{ background: "#FFFFF" }}
                    />
                  </tr>
                  <tr>
                    <td valign="top" />
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
          <tr>
            <td valign="top">
              <table width="100%" border={0} cellPadding={0} cellSpacing={0}>
                <tbody>
                  <tr>
                    <td align="left" valign="top">
                      <table
                        width="100%"
                        border={0}
                        cellSpacing={0}
                        cellPadding={0}
                      >
                        <tbody>
                          <tr>
                            <td
                              height={35}
                              align="center"
                              className="TeamCombo"
                              style={{ background: "#888399" }}
                            >
                              <p
                                style={{
                                  color: "#FFF",
                                  fontFamily: "Verdana, Geneva, sans-serif",
                                  fontSize: 13,
                                  fontWeight: "bold",
                                  margin: 0,
                                }}
                              >
                                {" "}
                                PERSONAL INFORMATION{" "}
                              </p>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td align="left" valign="top">
                      <table
                        width="100%"
                        border={0}
                        cellPadding={2}
                        cellSpacing={2}
                      >
                        <tbody>
                          <tr>
                            <td
                              height={35}
                              width="50%"
                              align="left"
                              className="FontTextBlue"
                              style={{
                                verticalAlign: "middle",
                                textAlign: "left",
                                paddingRight: 5,
                                background: "#FFFFFF",
                              }}
                            >
                              Client Code :{" "}
                            </td>
                            <td
                              align="center"
                              width="50%"
                              className="FontTextBlue"
                              style={{
                                verticalAlign: "middle",
                                textAlign: "left",
                                paddingRight: 5,
                                background: "#FFFFFF",
                              }}
                            >
                              {userData?.data?.userId}
                            </td>
                          </tr>
                          <tr>
                            <td
                              height={35}
                              align="left"
                              className="FontTextBlue"
                              style={{
                                verticalAlign: "middle",
                                textAlign: "left",
                                paddingRight: 5,
                                background: "#FFFFFF",
                              }}
                            >
                              Client Name :{" "}
                            </td>
                            <td
                              align="center"
                              className="FontTextBlue"
                              style={{
                                verticalAlign: "middle",
                                textAlign: "left",
                                paddingRight: 5,
                                textTransform: "uppercase",
                                background: "#FFFFFF",
                              }}
                            >
                              {userData?.data?.username}
                            </td>
                          </tr>
                          <tr>
                            <td
                              height={35}
                              align="left"
                              className="FontTextBlue"
                              style={{
                                verticalAlign: "middle",
                                textAlign: "left",
                                paddingRight: 5,
                                background: "#FFFFFF",
                              }}
                            >
                              Contact No :{" "}
                            </td>
                            <td
                              align="center"
                              className="FontTextBlue"
                              style={{
                                verticalAlign: "middle",
                                textAlign: "left",
                                paddingRight: 5,
                                background: "#FFFFFF",
                              }}
                            >
                              {userData?.data?.contact}
                            </td>
                          </tr>
                          <tr>
                            <td
                              height={35}
                              align="left"
                              className="FontTextBlue"
                              style={{
                                verticalAlign: "middle",
                                textAlign: "left",
                                paddingRight: 5,
                                background: "#FFFFFF",
                              }}
                            >
                              Date Of Joining :{" "}
                            </td>
                            <td
                              align="center"
                              className="FontTextBlue"
                              style={{
                                verticalAlign: "middle",
                                textAlign: "left",
                                paddingRight: 5,
                                background: "#FFFFFF",
                              }}
                            >
                              {moment(
                                userData?.data?.dateOfJoining,
                                "YYYY-MM-DD HH:mm:ss",
                              ).format("MMMM D, YYYY")}
                            </td>
                          </tr>
                          <tr>
                            <td
                              height={38}
                              align="left"
                              className="FontTextBlue"
                              style={{
                                verticalAlign: "middle",
                                textAlign: "left",
                                paddingRight: 5,
                                background: "#FFFFFF",
                              }}
                            >
                              Address :{" "}
                            </td>
                            <td
                              align="center"
                              className="FontTextBlue"
                              style={{
                                verticalAlign: "middle",
                                textAlign: "left",
                                paddingRight: 5,
                                background: "#FFFFFF",
                              }}
                            >
                              {userData?.data?.address}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td
                      align="center"
                      valign="bottom"
                      style={{ background: "#FFFFF" }}
                    />
                  </tr>
                  <tr>
                    <td align="left" valign="top">
                      &nbsp;
                    </td>
                  </tr>
                  <tr>
                    <td valign="top" />
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
          <tr>
            <td valign="top">
              <table width="100%" border={0} cellPadding={0} cellSpacing={0}>
                <tbody>
                  <tr>
                    <td align="left" valign="top">
                      <table
                        width="100%"
                        border={0}
                        cellSpacing={0}
                        cellPadding={0}
                      >
                        <tbody>
                          <tr>
                            <td
                              height={35}
                              align="center"
                              className="TeamCombo"
                              style={{ background: "#888399" }}
                            >
                              <p
                                style={{
                                  color: "#FFF",
                                  fontFamily: "Verdana, Geneva, sans-serif",
                                  fontSize: 13,
                                  fontWeight: "bold",
                                  margin: 0,
                                }}
                              >
                                {" "}
                                COMPANY INFORMATION{" "}
                              </p>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td align="left" valign="top">
                      <table
                        width="100%"
                        border={0}
                        cellPadding={2}
                        cellSpacing={2}
                      >
                        <tbody>
                          <tr>
                            <td
                              height={35}
                              width="50%"
                              align="left"
                              className="FontTextBlue"
                              style={{
                                verticalAlign: "middle",
                                textAlign: "left",
                                paddingRight: 5,
                                background: "#FFFFFF",
                              }}
                            >
                              HELP LINE NO :{" "}
                            </td>
                            <td
                              align="center"
                              width="50%"
                              className="FontTextBlue"
                              style={{
                                verticalAlign: "middle",
                                textAlign: "left",
                                paddingRight: 5,
                                background: "#FFFFFF",
                              }}
                            >
                              {userData?.data?.helpline}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td
                      align="center"
                      valign="bottom"
                      style={{ background: "#FFFFF" }}
                    />
                  </tr>
                  <tr>
                    <td align="left" valign="top">
                      &nbsp;
                    </td>
                  </tr>
                  <tr>
                    <td valign="top" />
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
      <BackBtn to="/main" name="BACK TO MAIN MENU" />
      <br />
      <br />
     
    </>
  )
}

export default Profile
