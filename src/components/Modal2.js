import React, { useState } from "react";
import { Modal } from "antd";
import { EditOutlined, CheckOutlined } from "@ant-design/icons";
import "../styles/Modal2.css";


const Modal2 = ({ visible, onClose, content }) => {
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [activeDropdownItem, setActiveDropdownItem] = useState(false);
    const [isEditingAmount, setIsEditingAmount] = useState(false);
    const [paymentAmount, setPaymentAmount] = useState("20000.00");
    const [isEditingNote, setIsEditingNote] = useState(false);
    const [additionalNote, setAdditionalNote] = useState("");
    const [isEditingMessage, setIsEditingMessage] = useState(false);
    const [messagePreview, setMessagePreview] = useState(
        "Your Subscription of LMN at Gayaan Fitness Park is Expired/Will be Expired on 10/08/2024. - Gayaan Fitness Park"
    );

    const handleCustom = () => {
        setActiveDropdownItem(true); // Set to true when "Custom Notification" is selected
    };

    const handleDropdownFocus = (dropdown) => {
        setActiveDropdown(dropdown);
    };

    const handleDropdownBlur = () => {
        setActiveDropdown(null);
    };

    const toggleEditAmount = () => {
        setIsEditingAmount(!isEditingAmount);
    };

    const handleAmountChange = (e) => {
        setPaymentAmount(e.target.value);
    };

    const saveAmount = () => {
        setIsEditingAmount(false); // Save and exit edit mode
    };

    const toggleEditNote = () => {
        setIsEditingNote(!isEditingNote);
    };

    const handleNoteChange = (e) => {
        setAdditionalNote(e.target.value);
    };

    const saveNote = () => {
        setIsEditingNote(false); // Save and exit edit mode
    };

    const toggleEditMessage = () => {
        setIsEditingMessage(!isEditingMessage);
    };

    const handleMessageChange = (e) => {
        setMessagePreview(e.target.value);
    };

    const saveMessage = () => {
        setIsEditingMessage(false); // Save and exit edit mode
    };

    return (
        <Modal visible={visible} onCancel={onClose} className="md2" footer={null} >
            <div className="main2" style={{ borderRadius: "25px" }}>
                <h2 style={{ color: "black" }}>Notify</h2>
                <div className="container-first" >
                    <div style={{ width: "470px" }} className="n1" id="n1">
                        <div className="middle">
                            <div className="r1">
                                <label htmlFor="Name" style={{color:"black"}}>Name of customer :</label>
                                <label htmlFor="Name" style={{ marginLeft: "7px",color:"black" }}>ABC</label>
                            </div>
                            <div className="r2">
                                <label style={{ marginTop: "5px", marginLeft: "2px",color:"black" }}>
                                    Notification type <span style={{ marginRight: "7px" }} />:
                                </label>
                                <select
                                    className={`select1 ${activeDropdown === "notification" ? "dropdown-active" : ""}`}
                                    onFocus={() => handleDropdownFocus("notification")}
                                    onBlur={handleDropdownBlur}
                                    onChange={(e) =>
                                        e.target.value === "Custom Notification"
                                            ? handleCustom()
                                            : setActiveDropdownItem(false) // Reset when another option is selected
                                    }
                                >
                                    <option value="Renew Notification">Renew Notification</option>
                                    <option value="Offer Notification">Offer Notification</option>
                                    <option value="Custom Notification">Custom Notification</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    {!activeDropdownItem && ( // Render container-2 only if Custom Notification is not selected
                        <div className="container-3">
                            <div
                                className="n1"
                                id="n2"
                                style={{
                                    backgroundColor: "rgb(161,116,100)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "flex-start",
                                }}
                            >
                                <div>
                                    <label style={{ paddingLeft: "30px",color:"black" }}>Mobile number</label>
                                    <label style={{ marginLeft: "15px",color:"black" }}>:</label>
                                    <label style={{ marginLeft: "15px",color:"black" }}>+91 9110232822</label>
                                </div>
                                <div style={{ paddingLeft: "35px" }}>
                                    <label style={{ marginRight: "5px",color:"black" }}>Subscription type :</label>
                                    <select
                                        className={`select2 ${activeDropdown === "subscription" ? "dropdown-active" : ""}`}
                                        onFocus={() => handleDropdownFocus("subscription")}
                                        onBlur={handleDropdownBlur}
                                    >
                                        <option value="Basic">Basic</option>
                                        <option value="Bronze">Bronze</option>
                                        <option value="Silver">Silver</option>
                                    </select>
                                </div>
                            </div>
                            <div className="n1" id="n3">
                                <div style={{ display: "flex", alignItems: "center" }}>
                                    <label style={{ paddingLeft: "40px", paddingRight: "15px",color:"black" }}>Payment Amount :</label>
                                    {isEditingAmount ? (
                                        <>
                                            <input
                                                type="text"
                                                value={paymentAmount}
                                                onChange={handleAmountChange}
                                                style={{
                                                    color:"black" ,
                                                    borderRadius: "15px",
                                                    border: "1px solid #2E5077",
                                                    outline: "none",
                                                    marginLeft: "5px",
                                                    paddingLeft:"15px",
                                                    backgroundColor: "white",
                                                    width: "100px",
                                                }}
                                            />
                                            <CheckOutlined
                                                onClick={saveAmount}
                                                style={{
                                                    marginLeft: "10px",
                                                    color: "green",
                                                    cursor: "pointer",
                                                }}
                                            />
                                        </>
                                    ) : (
                                        <>
                                            <label style={{color:"black"}}>{paymentAmount}</label>
                                            <EditOutlined
                                                onClick={toggleEditAmount}
                                                style={{
                                                    marginLeft: "10px",
                                                    color: "#2E5077",
                                                    cursor: "pointer",
                                                }}
                                            />
                                        </>
                                    )}
                                </div>
                                <div style={{ display: "flex", alignItems: "center", marginTop: "10px" }}>
                                    <label style={{ marginLeft: "40px", marginRight: "15px",color:"black" }}>Additional Note :</label>
                                    {isEditingNote ? (
                                        <>
                                            <input
                                                type="text"
                                                value={additionalNote}
                                                onChange={handleNoteChange}
                                                style={{
                                                    color:"black" ,
                                                    borderRadius: "15px",
                                                    border: "1px solid #2E5077",
                                                    outline: "none",
                                                    paddingLeft:"15px",
                                                    backgroundColor: "white",
                                                    width: "200px",
                                                }}
                                            />
                                            <CheckOutlined
                                                onClick={saveNote}
                                                style={{
                                                    marginLeft: "10px",
                                                    color: "green",
                                                    cursor: "pointer",
                                                }}
                                            />
                                        </>
                                    ) : (
                                        <>
                                            <label style={{color:"black"}}>{additionalNote || "Enter additional note"}</label>
                                            <EditOutlined
                                                onClick={toggleEditNote}
                                                style={{
                                                    marginLeft: "10px",
                                                    color:"#2E5077",
                                                    cursor: "pointer",
                                                }}
                                            />
                                        </>
                                    )}
                                </div>
                            </div>
                            <br />
                        </div>
                    )}
                </div>
                <div>
                    <div>
                        <label style={{color:"black"}}>Message Preview: Dear XYZ,</label>
                    </div>
                    <div style={{ height: "10px" }} />
                    <div>
                        {isEditingMessage ? (
                            <>
                                <input
                                    type="text"
                                    value={messagePreview}
                                    onChange={handleMessageChange}
                                    style={{
                                        color:"black" ,
                                        borderRadius: "15px",
                                        border: "1px solid #2E5077",
                                        outline: "none",
                                        paddingLeft:"15px",
                                        backgroundColor: "white",
                                        width: "90%",
                                    }}
                                />
                                <CheckOutlined
                                    onClick={saveMessage}
                                    style={{
                                        marginLeft: "10px",
                                        color: "green",
                                        cursor: "pointer",
                                    }}
                                />
                            </>
                        ) : (
                            <>
                                <div>
                                    <label style={{color:"black"}} className="expire-label">{messagePreview}</label>
                                    <EditOutlined
                                        onClick={toggleEditMessage}
                                        style={{
                                            marginLeft: "10px",
                                            color:"#2E5077",
                                            cursor: "pointer",
                                        }}
                                    />
                                </div>
                            </>
                        )}
                    </div>
                </div>
                <div style={{ height: "10px" }} />
                <div className="btn-n">
                    <button className="btn-notify">Send</button>
                    <button className="btn-notify">Cancel</button>
                </div>
            </div>
        </Modal>
    );
};

export default Modal2;
