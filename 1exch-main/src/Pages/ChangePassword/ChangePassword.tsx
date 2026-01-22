import "./password.scss"
import BackBtn from "../../Component/BackBtn/BackBtn"
import { useEffect, useState } from "react"
import { useUserCahngePasswordMutation } from "../../../store/service/userServices/userServices"
import snackbarUtil from "../../utils/Snackbar"
import { useNavigate } from "react-router-dom"

const ChangePassword = () => {
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")

  const nav = useNavigate()

  const [passwordChange, { data: passData }] = useUserCahngePasswordMutation()

  const handleUpdatePassword = () => {
    if (currentPassword && newPassword) {
      passwordChange({
        currentPassword,
        newPassword,
      })
    }
    // Implement password update logic here
  }

  useEffect(() => {
    if (passData) {
      if (passData?.status) {
        snackbarUtil.success(passData?.message)
        localStorage.clear()
        nav("/login")
      } else {
        snackbarUtil.error(passData?.message)
      }
    }
  }, [passData])
  return (
    <>
      <BackBtn to="/main" name="BACK TO MAIN MENU" />
      <br />

      <table
        width="100%"
        border={0}
        cellPadding={0}
        cellSpacing={0}
        className="password_ch"
      >
        <tbody>
          <tr>
            <td align="left" valign="top">
              <table width="100%" border={0} cellSpacing={0} cellPadding={0}>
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
                          margin: "0px",
                        }}
                      >
                        CHANGE PASSWORD
                      </p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
          <tr>
            <td align="left" valign="top">
              <table width="100%" border={0} cellPadding={2} cellSpacing={2}>
                <tbody>
                  <tr>
                    <td
                      height={35}
                      width="50%"
                      align="center"
                      className="FontTextBlue"
                      style={{
                        verticalAlign: "middle",
                        textAlign: "left",
                        paddingRight: 5,
                        background: "#FFFFFF",
                      }}
                    >
                      Current Password
                    </td>
                    <td
                      width="50%"
                      className="FontTextBlue"
                      style={{
                        verticalAlign: "middle",
                        textAlign: "center",
                        paddingRight: 5,
                        background: "#FFFFFF",
                      }}
                    >
                      <input
                        type="password"
                        className="input-style"
                        value={currentPassword}
                        onChange={e => setCurrentPassword(e.target.value)}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td
                      height={35}
                      width="50%"
                      align="center"
                      className="FontTextBlue"
                      style={{
                        verticalAlign: "middle",
                        textAlign: "left",
                        paddingRight: 5,
                        background: "#FFFFFF",
                      }}
                    >
                      New Password
                    </td>
                    <td
                      width="50%"
                      className="FontTextBlue"
                      style={{
                        verticalAlign: "middle",
                        textAlign: "center",
                        paddingRight: 5,
                        background: "#FFFFFF",
                      }}
                    >
                      <input
                        type="password"
                        className="input-style"
                        value={newPassword}
                        onChange={e => setNewPassword(e.target.value)}
                      />
                    </td>
                  </tr>
                  <tr>
                    <td
                      colSpan={2}
                      align="center"
                      width="100%"
                      className="FontTextBlue"
                      style={{
                        verticalAlign: "middle",
                        textAlign: "center",
                        paddingRight: 5,
                        background: "#FFFFFF",
                      }}
                    >
                      <button
                        type="button"
                        className="btn-style"
                        onClick={handleUpdatePassword}
                      >
                        Update Password
                      </button>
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
              style={{ background: "#FFFFFF" }}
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
      <br />
      <BackBtn to="/main" name="BACK TO MAIN MENU" />
    </>
  )
}

export default ChangePassword
