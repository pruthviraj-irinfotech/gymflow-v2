import React, { useState } from "react";
import Configuration from "./Configuration";

const ParentComponent = () => {
    const [menuItems, setMenuItems] = useState([
        { key: "1", name: "Home" },
        { key: "2", name: "About" },
        { key: "3", name: "Services" },
        { key: "4", name: "Contact" },
    ]);
    // Populate menuItems
    const updateMenuItemsOrder = (newOrder) => {
        setMenuItems(newOrder); // Update menu items order
    };

    return (
        <Configuration
            menuItems={menuItems}
            updateMenuItemsOrder={updateMenuItemsOrder}
        />
    );
};

export default ParentComponent;
