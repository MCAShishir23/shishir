import type { Fancy2 } from "../../../../store/service/odds/odds"
import { formatNumber } from "../FormateNum"

interface Props {
  fancyData: Fancy2[]
  handleBetData: (
    isFancy: boolean,
    isBack: boolean,
    odds: number,
    marketName: string,
    selectionId: string,
    priceValue: number,
    marketId: string,
    name: string,
    mode: string,
    date: any,
  ) => void
  focusAmountInput: () => void
}

const Fancy = ({ fancyData, handleBetData, focusAmountInput }: Props) => {
  return (
    <table
      width="100%"
      border={0}
      cellPadding={0}
      cellSpacing={2}
      id="sessionTable"
      className="ng-star-inserted"
    >
      <thead>
        <tr>
          <th
            align="center"
            className="FontTextWhite10px"
            style={{
              verticalAlign: "middle",
              width: "46%",
              height: "35px",
              background: "#004e92",
              textAlign: "center",
            }}
          >
            SESSION{" "}
          </th>
          <th
            align="center"
            className="FontTextWhite10px"
            style={{
              verticalAlign: "middle",
              width: "22%",
              background: "#004e92",
              textAlign: "center",
            }}
          >
            NOT{" "}
          </th>
          <th
            className="FontTextWhite10px"
            style={{
              verticalAlign: "middle",
              width: "22%",
              textAlign: "center",
              background: "#004e92",
            }}
          >
            YES{" "}
          </th>
        </tr>
      </thead>
      <tbody>
        {fancyData?.map(fancy => {
          return (
            <tr key={fancy?.mid}>
              <td
                height={35}
                className="textTeamHead text-center"
                style={{ background: "#fff" }}
              >
                <span className="ButtonSess">
                  <b> {fancy?.nation}</b>
                </span>
                <p style={{ fontSize: "x-small" }}>
                  {" "}
                  Session Limit :{fancy && formatNumber(fancy?.maxBet)}
                </p>
              </td>
              <td
                className="textTeamHead"
                style={{
                  color: "#00F",
                  background: "#fff",
                  textAlign: "center",
                }}
                onClick={() => {
                  if (fancy?.gstatus.toLowerCase() !== "suspended") {
                    handleBetData(
                      true,
                      false,
                      fancy?.l1,
                      "Fancy2",
                      fancy?.sid,
                      fancy?.ls1,
                      fancy?.mid,
                      fancy?.nation,
                      "No",
                      new Date(),
                    )
                    focusAmountInput()
                  }
                }}
              >
                <input
                  type="button"
                  className="ButtonNRun"
                  defaultValue={fancy?.l1}
                />
                <br />
                <input
                  type="button"
                  disabled
                  className="ButtonNRate"
                  defaultValue={fancy?.ls1}
                />
              </td>
              <td
                className="textTeamHead"
                style={{
                  color: "#0000ff",
                  background: "#fff",
                  textAlign: "center",
                }}
                onClick={() => {
                  if (fancy?.gstatus.toLowerCase() !== "suspended") {
                    handleBetData(
                      true,
                      true,
                      fancy?.b1,
                      "Fancy2",
                      fancy?.sid,
                      fancy?.bs1,
                      fancy?.mid,
                      fancy?.nation,
                      "Yes",
                      new Date(),
                    )
                    focusAmountInput()
                  }
                }}
              >
                <input
                  type="button"
                  className="ButtonYRun"
                  defaultValue={fancy?.b1}
                />
                <br />
                <input
                  type="button"
                  disabled
                  className="ButtonYRate"
                  defaultValue={fancy?.bs1}
                />
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

export default Fancy
