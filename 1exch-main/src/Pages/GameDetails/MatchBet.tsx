import React from "react"
import type { BetList } from "../../../store/service/userServices/user"

interface Props {
  betList: BetList
}

const MatchBet = ({ betList }: Props) => {
  return (
    <table width="100%" border={0} cellSpacing={2} cellPadding={0}>
      <tbody>
        <tr>
          <td>
            <table
              width="100%"
              border={0}
              cellPadding={2}
              cellSpacing={2}
              id="MyBets"
            >
              <tbody>
                <tr>
                  <td
                    height={25}
                    valign="middle"
                    style={{ background: "#004e92", textAlign: "center" }}
                    className="FontTextWhite10px"
                  >
                    {" "}
                    Sr.{" "}
                  </td>
                  <td
                    valign="middle"
                    style={{ background: "#004e92", textAlign: "right" }}
                    className="FontTextWhite10px"
                  >
                    {" "}
                    Rate
                  </td>
                  <td
                    valign="middle"
                    style={{ background: "#004e92", textAlign: "right" }}
                    className="FontTextWhite10px"
                  >
                    Amount
                  </td>
                  <td
                    valign="middle"
                    style={{ background: "#004e92", textAlign: "center" }}
                    className="FontTextWhite10px"
                  >
                    {" "}
                    Mode
                  </td>
                  <td
                    valign="middle"
                    className="FontTextWhite10px"
                    style={{ background: "#004e92", textAlign: "left" }}
                  >
                    Team
                  </td>
                </tr>
                {betList?.Bookmaker?.map((items, id: number) => {
                  return (
                    <tr className="ng-star-inserted">
                      <td
                        style={{ background: "#fff", textAlign: "right" }}
                        className="FontTextBlack10px"
                      >
                        {id + 1}
                      </td>
                      <td
                        style={{ background: "#fff", textAlign: "right" }}
                        className="FontTextBlack10px"
                      >
                        {items?.rate}
                      </td>
                      <td
                        style={{ background: "#fff", textAlign: "right" }}
                        className="FontTextBlack10px"
                      >
                        {items?.amount}
                      </td>
                      <td
                        className="FontTextBlack10px"
                        style={{ background: "#fff", textAlign: "center" }}
                      >
                        {items?.back ? "L" : "K"}
                      </td>
                      <td
                        style={{ background: "#fff", textAlign: "center",  textTransform:"uppercase" }}
                        className="FontTextBlack10px"
                      >
                        {items?.nation}
                      </td>
                    </tr>
                  )
                })}

                {/**/}
              </tbody>
            </table>
          </td>
        </tr>
      </tbody>
    </table>
  )
}

export default MatchBet
