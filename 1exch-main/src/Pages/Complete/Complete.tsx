import BackBtn from "../../Component/BackBtn/BackBtn"
import { useGetLedgerDetailsMutation } from "../../../store/service/userServices/userServices"
import { useEffect, useState } from "react"
import CommonLodding from "../../Component/CommonLodding"
import { Link, useNavigate } from "react-router-dom"
import { TablePagination } from "@mui/material"

const Complete = () => {
  const nav = useNavigate()
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(15)
  const [trigger, { data: ledgerData, isLoading }] =
    useGetLedgerDetailsMutation()

  useEffect(() => {
    trigger({})
  }, [])

  const handleNav = (matchId: number, name: string) => {
    nav(`/cricketResult/${matchId}`, { state: { name } })
  }

  const totalCount = ledgerData?.data?.length || 0
  const currentItems =
    ledgerData?.data?.slice(page * rowsPerPage, (page + 1) * rowsPerPage) || []

  const handleChangePage = (event, newPage) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = event => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  return (
    <>
      <BackBtn to="/main" name="BACK TO MAIN MENU" />
      <br />
      {currentItems?.map((items, index: number) => {
        if (items?.remark?.includes("Casino")) return null
        return (
          <div
            className=""
            key={index}
            onClick={() => handleNav(items?.matchId, items?.remark)}
          >
            <div className="TeamName">
              <Link to="#">{items?.remark}</Link>
            </div>
            <div className="profile-details">
              <Link to="#">
                <table width="100%" border={0} cellSpacing={0} cellPadding={0}>
                  <tbody>
                    <tr>
                      <td width="1%">&nbsp;</td>
                      <td className="GameList" style={{ verticalAlign: "top" }}>
                        <table
                          width="99%"
                          border={0}
                          cellSpacing={0}
                          cellPadding={0}
                        >
                          <tbody>
                            <tr>
                              <td align="center" className="GameList">
                                {items?.date} {items?.time}
                              </td>
                            </tr>
                            <tr>
                              <td align="center" className="GameList">
                                Match Bets : 0
                              </td>
                            </tr>
                            <tr>
                              <td align="center" className="GameList">
                                Session Bets : 0
                              </td>
                            </tr>
                            <tr>
                              <td align="center" className="GameList">
                                Won By :{" "}
                                <span style={{ textTransform: "uppercase" }}>
                                  {items?.wonBy}
                                </span>
                              </td>
                            </tr>
                            <tr>
                              <td
                                align="center"
                                className="GameList "
                                style={{
                                  color:
                                    Number(items?.won) === 0
                                      ? "#ff2e45"
                                      : "#00F",
                                }}
                              >
                                {" "}
                                {Number(items?.won) === 0 ? "Lost" : "Won"} Coin
                                :{" "}
                                {Number(items?.won) === 0
                                  ? -Number(items?.lost)?.toFixed(2)
                                  : Number(items?.won)?.toFixed(2)}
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
            <br /> &nbsp;
            <br />
          </div>
        )
      })}

     
      <TablePagination
        component="div"
        count={totalCount}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        sx={{ background: "#fff" }}
        showFirstButton
        showLastButton
        rowsPerPageOptions={[15, 25, 35, 45, 55]}
      />

      {isLoading && <CommonLodding />}
    </>
  )
}

export default Complete
