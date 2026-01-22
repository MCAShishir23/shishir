import type { BetList } from "../../../store/service/userServices/user"

interface Props {
  betList: BetList
}

const SessionBets = ({ betList }: Props) => {
  return (
    <table width="100%" border={0} cellSpacing={2} cellPadding={2}>
      <thead>
        <tr>
          <td
            height={25}
            style={{ background: "#004e92", textAlign: "center" }}
            className="FontTextWhite10px"
          >
            Sr.
          </td>
          <td
            align="left"
            style={{ background: "#004e92" }}
            className="FontTextWhite10px"
          >
            Session
          </td>
          <td
            valign="middle"
            style={{ background: "#004e92", textAlign: "right" }}
            className="FontTextWhite10px"
          >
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
            style={{ background: "#004e92", textAlign: "right" }}
            className="FontTextWhite10px"
          >
            Run
          </td>
          <td style={{ background: "#004e92" }} className="FontTextWhite10px">
            Mode
          </td>
          <td
            style={{ background: "#004e92", textAlign: "center" }}
            className="FontTextWhite10px"
          >
            Dec
          </td>
        </tr>
      </thead>
      <tbody>
        {betList?.Fancy2Market?.map((items, id: number) => {
          return (
            <tr className="ng-star-inserted">
              <td
                style={{ textAlign: "center", background: "#fff" }}
                className="FontTextBlack10px"
              >
                {id + 1}
              </td>
              <td
                style={{ textAlign: "center", background: "#fff", textTransform:"uppercase" }}
                className="FontTextBlack10px"
              >
                {items?.nation}
              </td>
              <td
                valign="middle"
                className="FontTextBlack10px"
                style={{ textAlign: "right", background: "#fff" }}
              >
                {items?.rate}
              </td>
              <td
                valign="middle"
                className="FontTextBlack10px"
                style={{ textAlign: "right", background: "#fff" }}
              >
                {items?.amount}
              </td>
              <td
                style={{ textAlign: "right", background: "#fff" }}
                className="FontTextBlack10px"
              >
                {items?.priveValue}
              </td>
              <td
                style={{ textAlign: "center", background: "#fff" }}
                className="FontTextBlack10px"
              >
                {items?.back ? "YES" : "NO"}
              </td>
              <td
                style={{ textAlign: "center", background: "#fff" }}
                className="FontTextBlack10px"
              >
                {items?.declared === "null" ? 0 : items?.declared}
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

export default SessionBets
