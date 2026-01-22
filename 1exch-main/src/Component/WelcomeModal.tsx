import "./style.scss"
import { Modal } from "react-bootstrap"

interface Props {
  show: boolean
  handleClose: any
}

const WelcomeModal = ({ show, handleClose }: Props) => {
  return (
    <>
      <Modal size="xl" show={show} onHide={handleClose} dialogClassName="welcome_modal" className="welcome">
        <Modal.Header>
          <span className="close"  onClick={handleClose}>×</span>
          <h2>&nbsp;&nbsp;&nbsp;Welcome To</h2>
          <h2>BETGURU</h2>
        </Modal.Header>
        <Modal.Body>
          <h6>Welcome To Our Exchange</h6>
        </Modal.Body>
        <Modal.Footer>
          <h3>Thanks For Visiting Our Site</h3>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default WelcomeModal
