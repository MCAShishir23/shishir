import { useEffect, useRef, useState } from "react"
import { useBetPlacedMutation } from "../../../store/service/userServices/userServices"
import snackbarUtil from "../../utils/Snackbar"
import { useParams } from "react-router-dom"

interface Props {
  focusAmountInput: () => void
  amountInputRef: React.MutableRefObject<HTMLInputElement>
  placeBetData: any
  setPlaceBetData: React.Dispatch<any>
  timer: number
  setTimer: React.Dispatch<React.SetStateAction<number>>
}

const Betslip = ({
  focusAmountInput,
  amountInputRef,
  placeBetData,
  setPlaceBetData,
  timer,
  setTimer,
}: Props) => {
  const { id } = useParams<{ id: string }>()
  const [trigger, { data: betplaceData, isLoading, error }] =
    useBetPlacedMutation()

  useEffect(() => {
    const timers = setTimeout(() => {
      if (timer > 0) {
        setTimer(o => o - 1)
      } else {
        setPlaceBetData({} as any)
        amountInputRef.current.value = ""
      }
    }, 1000)
    return () => clearInterval(timers)
  }, [timer])

  const handleAmountChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    setPlaceBetData((prev: any) => ({
      ...prev,
      stake: value,
    }))
  }

  const handleBetPlaced = () => {
    trigger(placeBetData)
  }

  useEffect(() => {
    if (betplaceData) {
      if (betplaceData.status) {
        snackbarUtil.success(betplaceData?.message)
        setPlaceBetData({} as any)
        if (amountInputRef.current) {
          amountInputRef.current.value = ""
        }
      } else {
        snackbarUtil.error(betplaceData?.message)
        setPlaceBetData({} as any)
        amountInputRef.current.value = ""
      }
    }
  }, [betplaceData, id])

  return (
    <table
      width="100%"
      border={0}
      cellPadding={0}
      cellSpacing={0}
      id="PlaceBet"
    >
      <tbody>
        <tr>
          <td
            height={35}
            className="FontTextBlue"
            style={{
              verticalAlign: "middle",
              background: "#004e92",
              textAlign: "center",
              color: "#fff",
            }}
          >
            AMOUNT
          </td>
          <td
            style={{
              verticalAlign: "middle",
              background: "#004e92",
              textAlign: "center",
            }}
          >
            <input
              type="number"
              list="AmountList"
              ref={amountInputRef}
              size={10}
              maxLength={7}
              autoComplete="OFF"
              className="MatchAmount "
              onChange={handleAmountChange}
            />
            <datalist id="AmountList">
              {[
                100, 500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000,
                10000, 15000, 20000, 25000, 30000, 35000, 40000, 45000, 50000,
                100000, 150000, 200000,
              ].map(value => (
                <option key={value} value={value} />
              ))}
            </datalist>
          </td>
          <td
            style={{
              verticalAlign: "middle",
              background: "#004e92",
              textAlign: "center",
            }}
          >
            <input
              type="text"
              id="AmountTime"
              size={4}
              maxLength={3}
              autoComplete="OFF"
              className="AmountTime"
              value={timer}
            />
          </td>
          <td
            style={{
              verticalAlign: "middle",
              background: "#004e92",
              textAlign: "center",
            }}
          >
            {isLoading ? (
              <div className="loading-spinner " />
            ) : (
              <button
                name="cmdDone"
                className="FontTextBlue"
                onClick={handleBetPlaced}
                disabled={timer === 0}
              >
                Done
              </button>
            )}
          </td>
        </tr>
      </tbody>
    </table>
  )
}

export default Betslip
