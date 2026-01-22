import { useParams } from "react-router-dom"
import {
  useGetIpfyQuery,
  useOddsDataQuery,
} from "../../../store/service/odds/oddsServices"
import Betslip from "./Betslip"
import Fancy from "./Fancy/Fancy"
import MatchOdds from "./MatchOdds/MatchOdds"
import "./style.scss"
import Score from "./TvScore/Score"
import TvScore from "./TvScore/TvScore"
import MatchBet from "./MatchBet"
import SessionBets from "./SessionBets"
import { useRef, useState } from "react"
import moment from "moment"
import snackbarUtil from "../../utils/Snackbar"
import {
  useGetBetListBymatchIdQuery,
  useGetOddsPnlQuery,
} from "../../../store/service/userServices/userServices"
import BackBtn from "../../Component/BackBtn/BackBtn"
import CommonLodding from "../../Component/CommonLodding"

const GameDeatils = () => {
  const [placeBetData, setPlaceBetData] = useState<any>({
    isFancy: false,
    isBack: false,
    odds: 0,
    stake: 0,
    marketName: "",
    selectionId: 0,
    priceValue: 0,
    placeTime: "",
    marketId: "",
    matchId: "",
    name: "",
    userIp: "",
    mode: "",
    deviceInfo: null,
  })
  const { id } = useParams()
  const [timer, setTimer] = useState<number>(0)
  const { data: oddsData, isLoading } = useOddsDataQuery(id || "", {
    refetchOnMountOrArgChange: true,
    pollingInterval: 1000,
  })
  const { data: betList } = useGetBetListBymatchIdQuery(
    { matchId: id || "" },
    { pollingInterval: 5000, refetchOnMountOrArgChange: true },
  )

  const { data: oddsPnl } = useGetOddsPnlQuery(
    { matchId: id || "" },
    { pollingInterval: 1000, refetchOnMountOrArgChange: true },
  )

  const { data: userIp } = useGetIpfyQuery()

  const amountInputRef = useRef<HTMLInputElement>(null)

  const focusAmountInput = () => {
    if (amountInputRef.current) {
      amountInputRef.current.focus()
    }
  }

  const handleBetData = (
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
  ) => {
    if (!id || !userIp) return
    setPlaceBetData(prev => ({
      ...prev,
      isFancy,
      isBack,
      odds,
      marketName,
      selectionId: !isFancy ? selectionId : 0,
      priceValue: isFancy ? priceValue : odds,
      marketId: isFancy ? selectionId : marketId,
      name,
      matchId: id,
      userIp: userIp?.ip,
      mode,
      placeTime: moment(date).format("YYYY-MM-DD HH:mm:ss.SSS"),
      deviceInfo: {
        userAgent:
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
        browser: "Chrome",
        device: "Macintosh",
        deviceType: "desktop",
        os: "Windows",
        os_version: "windows-10",
        browser_version: "108.0.0.0",
        orientation: "landscape",
      },
    }))
    setTimer(8)
    if (odds === 0) {
      snackbarUtil.error("Rate must be grater than zero")
    }
  }

  return (
    <>
      {isLoading && <CommonLodding />}
      <TvScore />
      <table width="100%" border={0} cellPadding={0} cellSpacing={0}>
        <tbody>
          <tr>
            <td align="left" valign="top">
              <Score oddsData={oddsData?.Odds} />
            </td>
          </tr>
          <tr>
            <td align="left" valign="top">
              <MatchOdds
                bookData={oddsData?.Bookmaker?.filter(
                  item => item?.t?.toLowerCase() === "bookmaker",
                )}
                handleBetData={handleBetData}
                focusAmountInput={focusAmountInput}
                oddsPnl={oddsPnl?.data}
              />
            </td>
          </tr>
          <tr>
            <td
              align="center"
              valign="bottom"
              //   bgcolor="#FFFFFF"
            />
          </tr>
          <tr>
            <td align="left" valign="top">
              <Fancy
                fancyData={oddsData?.Fancy2}
                handleBetData={handleBetData}
                focusAmountInput={focusAmountInput}
              />
            </td>
          </tr>
          <tr>
            <td align="left" valign="top">
              <Betslip
                focusAmountInput={focusAmountInput}
                amountInputRef={amountInputRef}
                placeBetData={placeBetData}
                setPlaceBetData={setPlaceBetData}
                timer={timer}
                setTimer={setTimer}
              />
            </td>
          </tr>
          <tr>
            <td valign="top" />
          </tr>
        </tbody>
      </table>
      <br />
      <MatchBet betList={betList?.data} />
      <br />
      <SessionBets betList={betList?.data} />
      <br />
      <BackBtn to="/inplay" name="BACK TO INPAY GAME" />
    </>
  )
}

export default GameDeatils
