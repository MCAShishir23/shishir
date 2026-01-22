import { useEffect, useState } from "react"
import BackBtn from "../../Component/BackBtn/BackBtn"
import { useActiveMatchQuery } from "../../../store/service/odds/oddsServices"
import moment from "moment"
import { useMatchSessionBetCountMutation } from "../../../store/service/userServices/userServices"
import { Link } from "react-router-dom"
import CommonLodding from "../../Component/CommonLodding"

const Inpaly = () => {
  const [matchedId, setMatchedIds] = useState<number[]>([])
  const { data, isLoading } = useActiveMatchQuery()
  const [getMatchSessionCount, { data: matchCount }] =
    useMatchSessionBetCountMutation();


  useEffect(() => {
    if (data?.data) {
      const matchedData = data?.data?.map(items => {
          return items?.matchId
        })
      setMatchedIds(matchedData || [])
    }
  }, [data])

  useEffect(() => {
    if (data)
      getMatchSessionCount({
        matchIdList: matchedId,
      })
  }, [matchedId])

  return (
    <div>
      <BackBtn to="/main" name="BACK TO MAIN MENU" />
      <br />
      {data?.data?.map(match => {
          const count = matchCount?.data?.find(
            matchedBetd => matchedBetd?.matchId == match?.matchId,
          )
          return (
            <>
              <div className="TeamName">
                <Link to={`/cricket/${match?.matchId}`}>
                  {" "}
                  {match?.matchName}
                </Link>
              </div>
              <div className="profile-details">
                <Link to={`/cricket/${match?.matchId}`}>
                  <table
                    width="100%"
                    border={0}
                    cellSpacing={0}
                    cellPadding={0}
                  >
                    <tbody>
                      <tr>
                        <td width="1%">&nbsp;</td>
                        <td
                          className="GameList"
                          style={{ verticalAlign: "top" }}
                        >
                          <table
                            width="99%"
                            border={0}
                            cellSpacing={0}
                            cellPadding={0}
                          >
                            <tbody>
                              <tr>
                                <td align="center" className="GameList">
                                  {moment(match?.openDate).format(
                                    "DD-MM-YYYY HH:MM:ss",
                                  )}
                                </td>
                              </tr>
                              <tr>
                                <td align="center" className="GameList">
                                  Match Bets :{" "}
                                  <span>{count?.matchBets || 0}</span>
                                </td>
                              </tr>
                              <tr>
                                <td align="center" className="GameList">
                                  Session Bets :{" "}
                                  <span>{count?.sessionBet || 0}</span>
                                </td>
                              </tr>
                              <tr>
                                <td align="center" className="GameList">
                                  Declared : <span>No</span>
                                </td>
                              </tr>
                              <tr>
                                <td align="center" className="GameList">
                                  Won By : <span />
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </td>
                        <td width="1%">&nbsp;</td>
                      </tr>
                    </tbody>
                  </table>
                </Link>
              </div>
            </>
          )
        })}

      {isLoading && <CommonLodding />}
    </div>
  )
}

export default Inpaly
