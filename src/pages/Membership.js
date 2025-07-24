import React from "react";
import { useState } from "react";
import { Col, Row, Button, message } from "antd";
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
  const [descriptionValues, setDescriptionValues] = useState({});

  const handleAddClick = () => {
    setShowAddForm(true);
  };

  const handleSave = (newMembership) => {
    setMemberships(prevMemberships => [...prevMemberships, newMembership]);
    setShowAddForm(false);
  };

  const handleEdit = (index) => {
    // Get the current description value from the textarea
    const currentDescription = descriptionValues[index] || memberships[index].description;
    
    // Update the membership description
    setMemberships(prevMemberships => 
      prevMemberships.map((membership, i) => 
        i === index 
          ? { ...membership, description: currentDescription }
          : membership
      )
    );

    // Clear the description input for this specific membership
    setDescriptionValues(prev => ({
      ...prev,
      [index]: ""
    }));

    // Show success message
    message.success("Description edited successfully!");
  };

  const handleDelete = (index) => {
    setMemberships(prevMemberships => 
      prevMemberships.filter((_, i) => i !== index)
    );
  };

  const handleDescriptionChange = (index, value) => {
    setDescriptionValues(prev => ({
      ...prev,
      [index]: value
    }));
  };

  return (
    <div className="membership-block custom-row">
      <Row gutter={1} style={{ width: "100%", margin: "0 auto" }}>
        <Col className="gutter-row" span={6}>
          <img
            src="assets/sport.png"
            alt="Description"
            style={{ width: "70%", height: "auto",backgroundColor:"#2E5077",padding:"20px",borderRadius:"20px" }}
          />
          <img
            src="assets/badge-two.png"
            alt="Description"
            style={{ width: "70%", height: "auto",backgroundColor:"#2E5077",padding:"20px",borderRadius:"20px" }}
          />
        </Col>
        <Col className="gutter-row" span={18}>
          <Button
            type="primary"
            style={{
              marginBottom: "20px",
              float: "right",
              background: "#2E5077",
              color: "white"
            }}
            onClick={handleAddClick}
          >
            + Add Membership
          </Button>
          
          {showAddForm && <AddMembershipForm onSave={handleSave} />}
          
          {!showAddForm &&
            memberships.map((membership, index) => (
              <div key={index} className="membership-card">
                <div style={{backgroundColor:"white",padding:"20px", borderRadius:"20px"}} className="membership-info">
                  <h2 style={{color:"black", fontSize:"24px"}}>Name of Membership: {membership.name}</h2>
                  <table style={{color:"black", fontSize:"18px"}}>
                    <tbody>
                      <tr>
                        <th>Date Created:</th>
                        <td>{membership.dateCreated}</td>
                      </tr>
                      <tr>
                        <th>Membership Amount (Rs):</th>
                        <td>{membership.amount}</td>
                      </tr>
                      <tr>
                        <th>Duration:</th>
                        <td>{membership.duration}</td>
                      </tr>
                      <tr>
                        <th>Offers:</th>
                        <td>{membership.offers}</td>
                      </tr>
                      <tr>
                        <th>Description:</th>
                        <td>{membership.description || "No description provided"}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                
                <div className="membership-buttons">
                  <div style={{ marginBottom: "10px" }}>
                    <TextArea 
                      rows={4} 
                      placeholder="Edit description here..."
                      value={descriptionValues[index] !== undefined ? descriptionValues[index] : membership.description}
                      onChange={(e) => handleDescriptionChange(index, e.target.value)}
                    />
                  </div>
                  <Button
                    type="primary"
                    style={{ 
                      marginBottom: "10px", 
                      marginRight: "10px",
                      background: "#2E5077",
                      color: "white"
                    }}
                    onClick={() => handleEdit(index)}
                  >
                    Edit
                  </Button>
                  <Button
                    type="primary"
                    style={{ 
                      marginBottom: "10px", 
                      background: "#2E5077", 
                      color: "white"
                    }}
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
        </Col>
      </Row>
    </div>
  );
}

export default Membership;