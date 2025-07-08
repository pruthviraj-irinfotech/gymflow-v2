import React, { useState } from "react";
import { Row, Col } from "antd";
import "../styles/theme.css";

function AddCategory() {
  const [categories, setCategories] = useState(["Gym", "Zumba"]);
  const [newCategory, setNewCategory] = useState("");

  const addCategory = () => {
    if (newCategory.trim() !== "") {
      setCategories([...categories, newCategory]);
      setNewCategory("");
    }
  };

  const deleteCategory = (category) => {
    setCategories(categories.filter((cat) => cat !== category));
  };

  return (
    <div className="app-container">
      <Row gutter={1}>
        <Col className="gutter-row" span={2}></Col>
        <Col className="gutter-row" span={18}></Col>
        <div className="category-form">
          <h2>Add Category</h2>
          <input
            type="text"
            placeholder="Enter Category Name"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
          <button onClick={addCategory}>Add Category</button>
        </div>
        <div className="category-list">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category, index) => (
                <tr key={index}>
                  <td>{category}</td>
                  <td>
                    <button
                      onClick={() => deleteCategory(category)}
                      className="delete-button"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Col className="gutter-row" span={4}></Col>
      </Row>
    </div>
  );
}

export default AddCategory;
