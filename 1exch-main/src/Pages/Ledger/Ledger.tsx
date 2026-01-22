import React, { useEffect, useState } from "react"
import BackBtn from "../../Component/BackBtn/BackBtn"
import { Link } from "react-router-dom"
import {
  useGetBetListLedgerMutation,
  useGetLedgerDetailsMutation,
} from "../../../store/service/userServices/userServices"
import moment from "moment"
import CasinoBetsRecords from "./CasinoBetsRecords"
import CommonLodding from "../../Component/CommonLodding"
import { TablePagination } from "@mui/material"

const Ledger = () => {
  const [show, setShow] = useState(false)
  const [casinoDate, setCasinoDate] = useState("")
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(20)

  const [trigger, { data: ledgerData, isLoading }] =
    useGetLedgerDetailsMutation()
  const [getCasinoLedger, { data: casinoLedger, isLoading: loading }] =
    useGetBetListLedgerMutation()

  useEffect(() => {
    trigger({})
  }, [trigger])

  const totalCount = ledgerData?.data?.length || 0
  const currentItems =
    ledgerData?.data?.slice(page * rowsPerPage, (page + 1) * rowsPerPage) || []

  const handleClose = () => setShow(!show)

  const handleOpen = (name, date, wonBy) => {
    setCasinoDate(date)
    if (name === "Casino Ledger" && wonBy === "Ledger") {
      setShow(true)
      getCasinoLedger({ date: moment(date, "DD.MM.YYYY").format("YYYY-MM-DD") })
    }
  }

  const handleChangePage = (event, newPage) => {
    setPage(newPage) // Ensure proper page updates
  }

  const handleChangeRowsPerPage = event => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  return (
    <>
      {isLoading && <CommonLodding />}
      <BackBtn to="/main" name="BACK TO MAIN MENU" />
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
                      >
                        <tbody>
                          <tr>
                            <td
                              height={35}
                              align="center"
                              className="TeamCombo"
                              style={{ background: "#3b394a" }}
                            >
                              <p
                                style={{
                                  color: "#FFF",
                                  fontFamily: "Verdana, Geneva, sans-serif",
                                  fontSize: 13,
                                  fontWeight: "bold",
                                }}
                              >
                                MY LEDGER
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
                              width="40%"
                              height={35}
                              align="center"
                              className="FontTextWhite10px"
                              style={{ background: "#888399" }}
                            >
                              MATCH NAME
                            </td>
                            <td
                              width="15%"
                              align="center"
                              className="FontTextWhite10px"
                              style={{ background: "#888399" }}
                            >
                              WON BY
                            </td>
                            <td
                              width="15%"
                              align="center"
                              className="FontTextWhite10px"
                              style={{ background: "#888399" }}
                            >
                              WON
                            </td>
                            <td
                              width="15%"
                              align="center"
                              className="FontTextWhite10px"
                              style={{ background: "#888399" }}
                            >
                              LOST
                            </td>
                            <td
                              width="15%"
                              align="center"
                              className="FontTextWhite10px"
                              style={{ background: "#888399" }}
                            >
                              BALANCE
                            </td>
                          </tr>
                          {currentItems.map((data, index) => (
                            <tr key={index}>
                              <td
                                height={35}
                                align="left"
                                className="FontText"
                                style={{
                                  background: "#ffffff",
                                  fontWeight: "bold",
                                }}
                                onClick={() =>
                                  handleOpen(
                                    data?.remark,
                                    data?.date,
                                    data?.wonBy,
                                  )
                                }
                              >
                                <Link
                                  to="#"
                                  style={{
                                    color: data?.remark?.includes("Casino")
                                      ? "rgb(233, 30, 99)"
                                      : "#000",

                                    textTransform: !data?.remark?.includes(
                                      "Casino",
                                    )
                                      ? "uppercase"
                                      : "capitalize",
                                  }}
                                >
                                  {data?.remark}{" "}
                                  {moment(data?.date)?.format("DD/MM/SS")}
                                </Link>
                              </td>
                              <td
                                align="center"
                                className="FontText"
                                style={{
                                  background: "#ffffff",
                                  textTransform: "uppercase",
                                }}
                              >
                                {data?.wonBy}
                              </td>
                              <td
                                align="right"
                                className="FontText"
                                style={{ background: "#FFFFFF" }}
                              >
                                {Number(data?.won).toFixed(2)}
                              </td>
                              <td
                                align="right"
                                className="FontText"
                                style={{ background: "#FFFFFF" }}
                              >
                                {Number(data?.lost).toFixed(2)}
                              </td>
                              <td
                                align="right"
                                className="FontText"
                                style={{ background: "#FFFFFF" }}
                              >
                                {Number(data?.balance).toFixed(2)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </td>
                  </tr>
                </tbody>
              </table>
            </td>
          </tr>
        </tbody>
      </table>
      <br />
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
        rowsPerPageOptions={[10, 20, 30, 40, 50]}
      />
      <BackBtn to="/main" name="BACK TO MAIN MENU" />
      <br />
      <CasinoBetsRecords
        show={show}
        handleClose={handleClose}
        data={casinoLedger?.data}
        casinoDate={casinoDate}
        loading={loading}
      />
    </>
  )
}

export default Ledger
