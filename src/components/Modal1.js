import React, { useState } from "react";
import { Modal } from "antd";
import '../styles/Modal1.css';

const Modal1 = ({ visible, onClose }) => {
    const [activeSection, setActiveSection] = useState(null);

    const handleCurrent = () => {
        setActiveSection('current');
    };

    const handleUpgrade = () => {
        setActiveSection('upgrade');
    };

    const handleDowngrade = () => {
        setActiveSection('downgrade');
    };

    const handleClose = () => {
        setActiveSection(null);
        onClose();
    };

    return (
        <Modal
            // title="Pending Renewal Details"
            visible={visible}
            onCancel={handleClose}
            footer={null}
            width={800}

            className="main-container custom-modal"
        >
            <div className="main">
                <div className="wrapper">
                    <h3 style={{ display: "block" }}>Renew</h3>
                    <div className="renew-modal">
                        <button
                            className={`btn ${activeSection === 'current' ? 'active' : ''}`}
                            onClick={handleCurrent}
                        >
                            Current Membership
                        </button>
                        <button
                            className={`btn ${activeSection === 'upgrade' ? 'active' : ''}`}
                            onClick={handleUpgrade}
                        >
                            Upgrade
                        </button>
                        <button
                            className={`btn ${activeSection === 'downgrade' ? 'active' : ''}`}
                            id="here"
                            onClick={handleDowngrade}
                        >
                            Downgrade
                        </button>
                    </div>

                    {/* Render based on activeSection */}
                    {activeSection === 'current' && <h3>Basic of 3 Months</h3>}
                    {activeSection === 'upgrade' && (
                        <div className="upgradediv">
                            <div>
                                <h3>Choose Plan</h3>
                            </div>
                            <div className="plan">
                                <div style={{display:"flex"}}>
                                    <input style={{transform: "scale(0.7)"}} type="radio" name="plans"/>
                                    <label style={{marginLeft:"-50px",color:"black"}} htmlFor="bronze">Bronze - 6 months</label>
                                </div>
                                <div style={{display:"flex"}}>
                                    <input style={{transform: "scale(0.7)"}} type="radio" name="plans"/>
                                    <label style={{marginLeft:"-50px",color:"black"}} htmlFor="silver">Silver - 12 months</label>
                                </div>
                            </div>
                        </div>
                    )}
                    {activeSection === 'downgrade' && (
                        <div className="downgradediv upgradediv">
                            <div>
                                <h3>Choose Plan</h3>
                            </div>
                            <div className="plan">
                                <div style={{display:"flex"}}>
                                    <input style={{transform: "scale(0.7)"}} type="radio" name="plans"/>
                                    <label style={{marginLeft:"-50px",color:"black"}} htmlFor="basic1">Basic - 1 month</label>
                                </div>
                                <div style={{display:"flex"}}>
                                    <input style={{transform: "scale(0.7)"}} type="radio" name="plans"/>
                                    <label style={{marginLeft:"-50px",color:"#black"}} htmlFor="basic2">Basic - 2 months</label>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="card">
                        <div>
                            <h2>Select Payment Type</h2>
                        </div>
                        <div style={{display:"flex"}}>
                            <input style={{transform: "scale(0.7)"}} type="radio" name="payment" value="Cash" />
                            <span className="orng"> Cash</span>
                        </div>
                        <div style={{display:"flex"}}>
                            <input style={{transform: "scale(0.7)"}} type="radio" name="payment" value="Card" />
                            <span className="orng">Card</span>
                        </div>
                        <div style={{display:"flex"}}>
                            <input style={{transform: "scale(0.7)"}} type="radio" name="payment" value="UPI" />
                            <span className="orng">UPI</span>
                        </div>
                    </div>
                </div>

                <div className="submit">
                    <input
                        type="button"
                        onClick={handleClose}
                        id="submit"
                        style={{
                            backgroundColor: "#2E5077",
                            color: "white",
                            cursor: "pointer",
                        }}
                        value="Renew Now"
                    />
                </div>
            </div>
        </Modal>
    );
};

export default Modal1;
