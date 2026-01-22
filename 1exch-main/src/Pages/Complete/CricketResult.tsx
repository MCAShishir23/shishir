import { useLocation, useParams } from "react-router-dom"
import { useGetLedgerBetDetailsMutation } from "../../../store/service/userServices/userServices"
import BackBtn from "../../Component/BackBtn/BackBtn"
import { useEffect } from "react"
import CommonLodding from "../../Component/CommonLodding"

const CricketResult = () => {
  const { id } = useParams()
  const { state } = useLocation()
  const [betTrigger, { data: ledgerBetData, isLoading }] =
    useGetLedgerBetDetailsMutation()

  useEffect(() => {
    betTrigger({
      matchId: Number(id) || 0,
    })
  }, [id])

  return (
    <>
      {isLoading && <CommonLodding />}
      <BackBtn to="/complete" name="BACK TO COMPLETE GAMES" />
      <br />
      <table width="100%" border={0} cellSpacing={0} cellPadding={0}>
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
                        style={{ background: "#FF471A" }}
                      >
                        <tbody>
                          <tr>
                            <td
                              height={35}
                              align="center"
                              className="TeamCombo"
                            >
                              <p
                                style={{
                                  color: "#FFF",
                                  fontFamily: "Verdana, Geneva, sans-serif",
                                  fontSize: 13,
                                  fontWeight: "bold",
                                  textTransform: "uppercase",
                                }}
                              >
                                {" "}
                                {id} {state?.name} {ledgerBetData?.data?.date}
                              </p>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td align="center" valign="top" style={{ paddingTop: 5 }}>
                      <p
                        className="price-btn price-btn-blue popup-with-zoom-anim"
                        style={{
                          background:
                            "linear-gradient(90.01deg, #000428 .01%, #004e92 99.99%)",
                          color: "#FFF",
                          fontFamily: "Verdana, Geneva, sans-serif",
                          fontSize: 15,
                          fontWeight: "bold",
                          padding: ".5em 0",
                          margin: 0,
                        }}
                      >
                        {" "}
                        Match Bet(s) Won By :{" "}
                        <span style={{textTransform:"uppercase"}}>{ledgerBetData?.data?.wonBy}</span>
                      </p>
                      <table
                        width="100%"
                        border={0}
                        cellPadding={2}
                        cellSpacing={2}
                        id="MyBets"
                      >
                        <tbody>
                          <tr>
                            <td colSpan={6} align="center" />
                          </tr>
                          <tr>
                            <td
                              height={25}
                              align="right"
                              valign="middle"
                              style={{ background: "#888399" }}
                              className="FontTextWhite10px"
                            >
                              {" "}
                              Rate{" "}
                            </td>
                            <td
                              align="right"
                              valign="middle"
                              style={{ background: "#888399" }}
                              className="FontTextWhite10px"
                            >
                              {" "}
                              Amount{" "}
                            </td>
                            <td
                              align="center"
                              valign="middle"
                              style={{ background: "#888399" }}
                              className="FontTextWhite10px"
                            >
                              {" "}
                              Mode{" "}
                            </td>
                            <td
                              align="center"
                              valign="middle"
                              style={{ background: "#888399" }}
                              className="FontTextWhite10px"
                            >
                              {" "}
                              Team{" "}
                            </td>
                            <td
                              align="right"
                              valign="middle"
                              style={{ background: "#888399" }}
                              className="FontTextWhite10px"
                            >
                              RAJASTHAN ROYALS
                            </td>
                            <td
                              align="right"
                              valign="middle"
                              style={{ background: "#888399" }}
                              className="FontTextWhite10px"
                            >
                              KOLKATA KNIGHT RIDERS
                            </td>
                            {/**/}
                          </tr>
                          <tr style={{ background: "#FFF" }}>
                            {/* <td height={25} align="right" className="FontText">
                              0.13
                            </td>
                            <td align="right" className="FontText">
                              100
                            </td>
                            <td align="center" className="FontText">
                              <div>K</div>
                            </td>
                            <td align="center" className="FontText">
                              KOLKATA KNIGHT RIDERS
                            </td>
                            <td align="right" className="FontText">
                              -100
                            </td>
                            <td align="right" className="FontText">
                              13
                            </td> */}
                            
                          </tr>
                          {/**/}
                          <tr style={{ background: "#FFF" }}>
                            <td
                              height={25}
                              colSpan={6}
                              align="center"
                              className="FontText"
                              style={{
                                color:
                                  ledgerBetData?.data?.matchWon > 0
                                    ? "rgb(0, 0, 255)"
                                    : "rgb(255, 0, 0)",
                              }}
                            >
                              {" "}
                              You{" "}
                              {ledgerBetData?.data?.matchWon > 0
                                ? "Win"
                                : "Loss"}{" "}
                              {ledgerBetData?.data?.matchWon}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td align="center" valign="bottom">
                      &nbsp;
                    </td>
                  </tr>
                  <tr>
                    <td align="center" valign="top" style={{ paddingTop: 5 }}>
                      <p
                        className="price-btn price-btn-blue popup-with-zoom-anim"
                        style={{
                          background:
                            "linear-gradient(90.01deg, #000428 .01%, #004e92 99.99%)",
                          color: "#FFF",
                          fontFamily: "Verdana, Geneva, sans-serif",
                          fontSize: 15,
                          fontWeight: "bold",
                          padding: ".5em 0",
                          margin: 0,
                        }}
                      >
                        {" "}
                        Session Bet(s)
                      </p>
                      <table
                        width="100%"
                        border={0}
                        cellSpacing={2}
                        cellPadding={2}
                      >
                        <tbody>
                          <tr>
                            <td colSpan={5} />
                          </tr>
                          <tr>
                            <td
                              height={25}
                              align="left"
                              style={{ background: "#888399" }}
                              className="FontTextWhite10px"
                            >
                              {" "}
                              Session{" "}
                            </td>
                            <td
                              align="right"
                              valign="middle"
                              style={{ background: "#888399" }}
                              className="FontTextWhite10px"
                            >
                              {" "}
                              Rate{" "}
                            </td>
                            <td
                              align="right"
                              valign="middle"
                              style={{ background: "#888399" }}
                              className="FontTextWhite10px"
                            >
                              {" "}
                              Amount{" "}
                            </td>
                            <td
                              align="right"
                              style={{ background: "#888399" }}
                              className="FontTextWhite10px"
                            >
                              Runs
                            </td>
                            <td
                              align="center"
                              style={{ background: "#888399" }}
                              className="FontTextWhite10px"
                            >
                              {" "}
                              Mode
                            </td>
                            <td
                              align="center"
                              style={{ background: "#888399" }}
                              className="FontTextWhite10px"
                            >
                              {" "}
                              Dec
                            </td>
                          </tr>
                          {ledgerBetData?.data?.sessionBets?.map(items => {
                            return (
                              <tr style={{ background: "#FFF" }}>
                                <td className="FontText" style={{textTransform:"uppercase"}}> 
                                  {items?.selectionName}
                                </td>
                                <td
                                  className="FontText"
                                  style={{ textAlign: "right" }}
                                >
                                  {items?.rate}
                                </td>
                                <td
                                  className="FontText"
                                  style={{ textAlign: "right" }}
                                >
                                  {" "}
                                  {items?.amount}
                                </td>
                                <td
                                  className="FontText"
                                  style={{ textAlign: "right" }}
                                >
                                  {items.run}
                                </td>
                                <td
                                  className="FontText"
                                  style={{ textAlign: "center" }}
                                >
                                  {items?.mode}
                                </td>
                                <td
                                  className="FontText"
                                  style={{ textAlign: "center" }}
                                >
                                  {items?.declared}
                                </td>
                              </tr>
                            )
                          })}

                          {/**/}
                          <tr style={{ background: "#FFF" }}>
                            <td
                              height={25}
                              colSpan={6}
                              align="center"
                              className="FontText"
                              style={{
                                color:
                                  ledgerBetData?.data?.sessionWon > 0
                                    ? "rgb(0, 0, 255)"
                                    : "rgb(255, 0, 0)",
                              }}
                            >
                              {" "}
                              You{" "}
                              {ledgerBetData?.data?.sessionWon > 0
                                ? "Win"
                                : "Loss"}{" "}
                              {ledgerBetData?.data?.sessionWon}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td valign="top">&nbsp;</td>
                  </tr>
                  <tr>
                    <td valign="top" align="center">
                      <p
                        className="price-btn price-btn-blue popup-with-zoom-anim"
                        style={{
                          background:
                            "linear-gradient(90.01deg, #000428 .01%, #004e92 99.99%)",
                          color: "#FFF",
                          fontFamily: "Verdana, Geneva, sans-serif",
                          fontSize: 15,
                          fontWeight: "bold",
                          padding: ".5em 0",
                          margin: 0,
                        }}
                      >
                        {" "}
                        Match Session Plus Minus
                      </p>
                    </td>
                  </tr>
                  <tr style={{ background: "#FFF" }}>
                    <td
                      height={25}
                      colSpan={6}
                      align="center"
                      className="FontText"
                      style={{
                        color:
                          ledgerBetData?.data?.matchWon > 0
                            ? "rgb(0, 0, 255)"
                            : "rgb(255, 0, 0)",
                      }}
                    >
                      {" "}
                      {ledgerBetData?.data?.matchWon > 0
                        ? "You Win"
                        : "You Loss"}{" "}
                      {ledgerBetData?.data?.matchWon}
                    </td>
                  </tr>
                  <tr>
                    <td valign="top">&nbsp;</td>
                  </tr>
                  <tr>
                    <td valign="top" align="center">
                      <p
                        className="price-btn price-btn-blue popup-with-zoom-anim"
                        style={{
                          background:
                            "linear-gradient(90.01deg, #000428 .01%, #004e92 99.99%)",
                          color: "#FFF",
                          fontFamily: "Verdana, Geneva, sans-serif",
                          fontSize: 15,
                          fontWeight: "bold",
                          padding: ".5em 0",
                          margin: 0,
                        }}
                      >
                        {" "}
                        My Commission
                      </p>
                    </td>
                  </tr>
                  <tr style={{ background: "#FFF" }}>
                    <td
                      height={25}
                      colSpan={6}
                      align="center"
                      className="FontText"
                      style={{ color: "#00F" }}
                    >
                      {ledgerBetData?.data?.totalCommission?.toFixed(2)}
                    </td>
                  </tr>
                  <tr>
                    <td valign="top">&nbsp;</td>
                  </tr>
                  <tr>
                    <td valign="top" align="center">
                      <p
                        className="price-btn price-btn-blue popup-with-zoom-anim"
                        style={{
                          background:
                            "linear-gradient(90.01deg, #000428 .01%, #004e92 99.99%)",
                          color: "#FFF",
                          fontFamily: "Verdana, Geneva, sans-serif",
                          fontSize: 15,
                          fontWeight: "bold",
                          padding: ".5em 0",
                          margin: 0,
                        }}
                      >
                        {" "}
                        Amount After Comm.
                      </p>
                    </td>
                  </tr>
                  <tr style={{ background: "#FFF" }}>
                    <td
                      height={25}
                      colSpan={6}
                      align="center"
                      className="FontText"
                      style={{
                        color:
                          ledgerBetData?.data?.totalWon > 0
                            ? "rgb(0, 0, 255)"
                            : "rgb(255, 0, 0)",
                      }}
                    >
                      {" "}
                      You {ledgerBetData?.data?.totalWon > 0
                        ? "Win"
                        : "Loss"}{" "}
                      {ledgerBetData?.data?.totalWon}
                    </td>
                  </tr>
                  {/* <tr>
                    <td valign="top">&nbsp;</td>
                  </tr>
                  <tr>
                    <td valign="top" align="center">
                      <p
                        className="price-btn price-btn-blue popup-with-zoom-anim"
                        style={{
                          background: "linear-gradient(90.01deg, #000428 .01%, #004e92 99.99%)",
                          color: "#FFF",
                          fontFamily: "Verdana, Geneva, sans-serif",
                          fontSize: 15,
                          fontWeight: "bold",
                          padding: ".5em 0",
                          margin: 0,
                        }}
                      >
                        {" "}
                        Mob. App. Charges
                      </p>
                    </td>
                  </tr>
                  <tr style={{ background: "#FFF" }}>
                    <td
                      height={25}
                      colSpan={6}
                      align="center"
                      className="FontText"
                      style={{ color: "#F00" }}
                    >
                      0
                    </td>
                  </tr> */}
                  <tr>
                    <td valign="top">&nbsp;</td>
                  </tr>
                  <tr>
                    <td valign="top" align="center">
                      <p
                        className="price-btn price-btn-blue popup-with-zoom-anim"
                        style={{
                          background:
                            "linear-gradient(90.01deg, #000428 .01%, #004e92 99.99%)",
                          color: "#FFF",
                          fontFamily: "Verdana, Geneva, sans-serif",
                          fontSize: 15,
                          fontWeight: "bold",
                          padding: ".5em 0",
                          margin: 0,
                        }}
                      >
                        {" "}
                        Net Plus Minus
                      </p>
                    </td>
                  </tr>
                  <tr style={{ background: "#FFF" }}>
                    <td
                      height={25}
                      colSpan={6}
                      align="center"
                      className="FontText"
                      style={{ color: "rgb(0, 0, 255)" }}
                    >
                      {" "}
                      You Win 13.00{" "}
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
      <br />
      <BackBtn to="/complete" name="BACK TO COMPLETE GAMES" />
      <br />
      <br />
    </>
  )
}

export default CricketResult
