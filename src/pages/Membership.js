import React from "react";
import { useState } from "react";
import { Col, Row, Button, message, Modal } from "antd";
import { Input } from "antd";
import "../styles/theme.css";
import AddMembershipForm from "./AddMembershipForm";
import '../styles/Membership.css'

const { TextArea } = Input;

function Membership() {
  // Use useState for memberships to make it reactive
  const [memberships, setMemberships] = useState([
    {
      name: "Basic",
      dateCreated: "01/04/2024",
      amount: "2000.00",
      duration: "3 months",
      offers: "20%",
      description: "",
    },
    {
      name: "Bronze",
      dateCreated: "01/04/2024",
      amount: "3000.00",
      duration: "6 months",
      offers: "20%",
      description: "",
    },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editMembership, setEditMembership] = useState({});

  const handleAddClick = () => {
    setShowAddForm(true);
  };

  const handleCloseModal = () => {
    setShowAddForm(false);
  };

  const handleSave = (newMembership) => {
    setMemberships(prevMemberships => [...prevMemberships, newMembership]);
    setShowAddForm(false);
  };

  const handleEditMembership = (index) => {
    setEditingIndex(index);
    setEditMembership({...memberships[index]});
  };

  const handleSaveMembership = (index) => {
    // Update the membership
    setMemberships(prevMemberships => 
      prevMemberships.map((membership, i) => 
        i === index ? editMembership : membership
      )
    );

    // Reset editing state
    setEditingIndex(null);
    setEditMembership({});

    // Show success message
    message.success("Membership updated successfully!");
  };

  const handleCancelEdit = () => {
    setEditingIndex(null);
    setEditMembership({});
  };

  const handleDelete = (index) => {
    setMemberships(prevMemberships => 
      prevMemberships.filter((_, i) => i !== index)
    );
    message.success("Membership deleted successfully!");
  };

  const handleInputChange = (field, value) => {
    setEditMembership(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="membership-block custom-row">
      <Row gutter={1} style={{ width: "80%", margin: "0 auto" }}>
        <Col className="gutter-row" span={24} style={{ left:"2vw" }}>
          <Button
            type="primary"
            style={{
              marginBottom: "20px",
              float: "right",
              background: "#2E5077",
              color: "white",
              width: "150px",
            }}
            onClick={handleAddClick}
          >
            + Add Membership
          </Button>
          
          <Modal
            open={showAddForm}
            onCancel={handleCloseModal}
            footer={null}
            width={800}
            centered
          >
            <AddMembershipForm onSave={handleSave} onCancel={handleCloseModal} />
          </Modal>
          
          {memberships.map((membership, index) => (
              <div key={index} style={{
                backgroundColor: '#f5f5f5',
                borderRadius: '15px',
                padding: '20px',
                margin: '15px 0',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                border: '2px solid #e0e0e0',
                maxWidth: '500px'
              }}>
                {editingIndex === index ? (
                  // Edit Mode - Keep existing edit form
                  <div style={{backgroundColor:"white",padding:"20px", borderRadius:"20px"}}>
                    <h2 style={{color:"black", fontSize:"24px", marginBottom: "20px"}}>Edit Membership</h2>
                    <div style={{marginBottom: "15px"}}>
                      <label style={{display: "block", marginBottom: "5px", fontWeight: "bold", color: "black"}}>
                        Name of Membership:
                      </label>
                      <Input 
                        value={editMembership.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Membership name"
                      />
                    </div>
                    
                    <div style={{marginBottom: "15px"}}>
                      <label style={{display: "block", marginBottom: "5px", fontWeight: "bold", color: "black"}}>
                        Date Created:
                      </label>
                      <Input 
                        value={editMembership.dateCreated}
                        onChange={(e) => handleInputChange('dateCreated', e.target.value)}
                        placeholder="DD/MM/YYYY"
                      />
                    </div>
                    
                    <div style={{marginBottom: "15px"}}>
                      <label style={{display: "block", marginBottom: "5px", fontWeight: "bold", color: "black"}}>
                        Membership Amount (Rs):
                      </label>
                      <Input 
                        value={editMembership.amount}
                        onChange={(e) => handleInputChange('amount', e.target.value)}
                        placeholder="Amount"
                      />
                    </div>
                    
                    <div style={{marginBottom: "15px"}}>
                      <label style={{display: "block", marginBottom: "5px", fontWeight: "bold", color: "black"}}>
                        Duration:
                      </label>
                      <Input 
                        value={editMembership.duration}
                        onChange={(e) => handleInputChange('duration', e.target.value)}
                        placeholder="Duration"
                      />
                    </div>
                    
                    <div style={{marginBottom: "15px"}}>
                      <label style={{display: "block", marginBottom: "5px", fontWeight: "bold", color: "black"}}>
                        Offers:
                      </label>
                      <Input 
                        value={editMembership.offers}
                        onChange={(e) => handleInputChange('offers', e.target.value)}
                        placeholder="Offers"
                      />
                    </div>
                    
                    <div style={{marginBottom: "20px"}}>
                      <label style={{display: "block", marginBottom: "5px", fontWeight: "bold", color: "black"}}>
                        Description:
                      </label>
                      <TextArea 
                        rows={4} 
                        value={editMembership.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        placeholder="Enter description"
                      />
                    </div>
                    
                    <div>
                      <Button
                        type="primary"
                        style={{ 
                          marginRight: "10px",
                          background: "#2E5077",
                          color: "white"
                        }}
                        onClick={() => handleSaveMembership(index)}
                      >
                        Save Changes
                      </Button>
                      <Button
                        onClick={handleCancelEdit}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '15px'
                  }}>
                    {/* Icon/Image */}
                    <div style={{
                      width: '130px',
                      height: '130px',
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <img
                        src={index % 2 === 0 ? "assets/sport.png" : "assets/badge-two.png"}
                        alt="Membership"
                        style={{ 
                          width: "110px", 
                          height: "110px",
                          backgroundColor:"#2E5077",
                          padding:"15px",
                          borderRadius:"10px",
                          objectFit: "contain"
                        }}
                      />
                    </div>

                    {/* Content */}
                    <div style={{ flex: 1 }}>
                      {/* Title */}
                      <h2 style={{
                        fontSize: '28px',
                        fontWeight: 'bold',
                        color: '#333',
                        margin: '0 0 8px 0',
                        fontFamily: 'Arial, sans-serif'
                      }}>
                        {membership.name} Subscription
                      </h2>

                      {/* Price and Duration */}
                      <div style={{
                        fontSize: '18px',
                        fontWeight: 'bold',
                        color: '#333',
                        marginBottom: '6px'
                      }}>
                        Price: INR {membership.amount}
                      </div>
                      
                      <div style={{
                        fontSize: '18px',
                        fontWeight: 'bold',
                        color: '#333',
                        marginBottom: '15px'
                      }}>
                        Duration: {membership.duration}
                      </div>

                      {/* Bottom section with Offer and Date */}
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        marginTop: '15px'
                      }}>
                        <div>
                          <div style={{
                            fontSize: '16px',
                            fontWeight: 'bold',
                            color: '#333',
                            // marginBottom: '3px',
                            display: 'flex',
                            alignItems:"center",
                            gap:"5px"
                          }}>
                            Offer: <div style={{
                            fontSize: '15px',
                            color: '#ff4444',
                            fontWeight: 'normal'
                          }}>
                            {membership.offers || 'No offer'}
                          </div>
                          </div>
                          
                        </div>

                        <div style={{textAlign: 'right'}}>
                          <div style={{
                            fontSize: '16px',
                            fontWeight: 'bold',
                            color: '#333',
                            marginBottom: '3px',
                            display: 'flex',
                            alignItems:"center",
                            gap:"5px"
                          }}>
                            Date of Creation: <div style={{
                            fontSize: '14px',
                            color: '#666'
                          }}>{membership.dateCreated}
                          </div>
                          </div>
                        </div>
                      </div>

                      {/* Description */}
                      <div style={{
                        marginTop: '15px'
                      }}>
                        <div style={{
                          fontSize: '16px',
                          fontWeight: 'bold',
                          color: '#333',
                          marginBottom: '5px'
                        }}>
                          Description:
                        </div>
                        <div style={{
                          fontSize: '14px',
                          color: '#ff4444',
                          fontWeight: 'normal',
                          fontStyle: 'italic'
                        }}>
                          {membership.description || 'No description provided'}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div style={{ marginTop: '20px' }}>
                        <Button
                          type="primary"
                          size="small"
                          style={{ 
                            marginRight: "10px",
                            background: "#2E5077",
                            color: "white"
                          }}
                          onClick={() => handleEditMembership(index)}
                        >
                          Edit Membership
                        </Button>
                        <Button
                          type="primary"
                          danger
                          size="small"
                          onClick={() => handleDelete(index)}
                        >
                          Delete Membership
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
        </Col>
      </Row>
    </div>
  );
}

export default Membership;