import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleXmark } from "@fortawesome/free-regular-svg-icons";

function Modal({ title, children, onClose }) {
  return (
    <div className="overlay">
      <div className="modal">
        <div className="modal-header">
          <span>{title}</span>
          <button onClick={onClose} style={{ background: "none", border: "none" }}>
            <FontAwesomeIcon icon={faCircleXmark} style={{ color: "#9c9999ff", fontSize: "22px" }} />
          </button>
        </div>

        <div className="modal-body">{children}</div>

        <div className="modal-footer">
          <button className="btn cancel">Cancel</button>
          <button className="btn save">Save</button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
