import React from "react";

const MenuSorting1 = ({ menuItems, updateMenuItemsOrder }) => {
  // Ensure menuItems is always an array
  if (!Array.isArray(menuItems)) {
    return <div>No menu items available</div>;
  }

  return (
    <div>
      {menuItems.map((item) => (
        <div key={item.key}>
          <h3>{item.name}</h3>
          <p>{item.address}</p>
        </div>
      ))}
    </div>
  );
};

export default MenuSorting1;
