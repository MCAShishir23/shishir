import type { Bookmaker } from "../../../../store/service/odds/odds"
import type { OdssPnl } from "../../../../store/service/userServices/user"
import { formatNumber } from "../FormateNum"

interface Props {
  bookData: Bookmaker[]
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
  oddsPnl: OdssPnl[]
}

const MatchOdds = ({
  bookData,
  handleBetData,
  focusAmountInput,
  oddsPnl,
}: Props) => {

  return (
    <table
      id="MatchBets"
      width="100%"
      border={0}
      cellPadding={2}
      cellSpacing={2}
    >
      <thead>
        <tr className="">
          <th
            className="FontTextWhite10px text-center"
            style={{
              verticalAlign: "middle",
              width: "46%",
              height: "35px",
              background: "#004e92",
            }}
          >
            <span>TEAM</span>
            <p>Max : {formatNumber(bookData?.[0]?.maxBet)}</p>
          </th>
          <th
            className="FontTextWhite10px text-center"
            style={{
              verticalAlign: "middle",
              width: "22%",
              background: "#004e92",
            }}
          >
            LAGAI{" "}
          </th>
          <th
            className="FontTextWhite10px text-center"
            style={{
              verticalAlign: "middle",
              width: "22%",
              background: "#004e92",
            }}
          >
            KHAI{" "}
          </th>
        </tr>
        {/**/}
      </thead>
      <tbody>
        {bookData?.map(data => {
          const oddsData = oddsPnl?.filter(item => item?.marketId === data?.mid)
          const oddsPnlData = oddsData?.[0]
            ? {
                [oddsData?.[0].selection1]: oddsData?.[0].pnl1,
                [oddsData?.[0].selection2]: oddsData?.[0].pnl2,
                [oddsData?.[0].selection3]: oddsData?.[0].pnl3,
              }
            : {}
          return (
            <tr className="" key={data?.sid}>
              <td
                height={35}
                className="FontTextBlue"
                style={{
                  verticalAlign: "middle",
                  background: "#fff",
                  textAlign: "center",
                }}
              >
                <span className="teamNameForOdds">{data?.nation}</span>
                <br />
                <span
                  style={{
                    color:
                      oddsPnlData[parseInt(data?.sid)] <= 0
                        ? "rgb(255, 0, 0)"
                        : "rgb(43, 43, 245)",
                    margin: 10,
                    fontSize: "x-small",
                  }}
                >
                  {" "}
                  {oddsPnlData[parseInt(data?.sid)] || 0}
                </span>
              </td>
              <td
                style={{
                  verticalAlign: "middle",
                  background: "#fff",
                  textAlign: "center",
                }}
                onClick={() => {
                  if (data?.gstatus.toLowerCase() !== "suspended") {
                    handleBetData(
                      false,
                      true,
                      data?.b1,
                      "Bookmaker",
                      data?.sid,
                      data?.bs1,
                      data?.mid,
                      data?.nation,
                      "LAGAI",
                      new Date(),
                    )
                    focusAmountInput()
                  }
                }}
              >
                <input
                  type="button"
                  className="ButtonYRun"
                  defaultValue={data?.b1}
                />
              </td>
              <td
                className="textTeamHead text-center"
                style={{
                  verticalAlign: "middle",
                  color: "#F00",
                  background: "#fff",
                }}
                onClick={() => {
                  if (data?.gstatus.toLowerCase() !== "suspended") {
                    handleBetData(
                      false,
                      true,
                      data?.l1,
                      "Bookmaker",
                      data?.sid,
                      data?.ls1,
                      data?.mid,
                      data?.nation,
                      "KHAI",
                      new Date(),
                    )
                    focusAmountInput()
                  }
                }}
              >
                <input
                  type="button"
                  name="FRate1"
                  id="FRate1"
                  className="ButtonL"
                  defaultValue={data?.l1}
                />
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

export default MatchOdds
