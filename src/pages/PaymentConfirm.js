import React from "react";
import "../styles/PaymentConfirm.css";

function PaymentConfirm({ isVisible, onClose, onConfirm, popupData, handlePopupChange }) {
    if (!isVisible) {
        return null;
    }

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h2>Confirm Payment</h2>
                <div className="modal-content">

                    <label style={{color:"black"}}>Total Amount</label>
                    <input
                        type="number"
                        name="totalAmount"
                        value={popupData.totalAmount}
                        onChange={handlePopupChange}
                        style={{backgroundColor:"white", color:"black"}}
                    />
                    <label style={{color:"black"}}>Amount Paid</label>
                    <input
                        type="number"
                        name="amountPaid"
                        value={popupData.amountPaid}
                        onChange={handlePopupChange}
                        style={{backgroundColor:"white", color:"black"}}
                    />
                    <label style={{color:"black"}}>Due Amount</label>
                    <input
                        type="number"
                        name="due"
                        value={popupData.due}
                        onChange={handlePopupChange}
                        style={{backgroundColor:"white", color:"black"}}
                    />
                </div>
                <div className="modal-actions">
                    <button onClick={onClose} className="btn cancel-btn">
                        Cancel
                    </button>
                    <button onClick={onConfirm} className="btn confirm-btn">
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    );
}

export default PaymentConfirm;
