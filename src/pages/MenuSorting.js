import React, { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import "../styles/theme.css";

const initialItems = [
  { id: "dashboard", text: "DASHBOARD", icon: "📊" },
  { id: "add-user", text: "ADD USER", icon: "👤" },
  { id: "members", text: "MEMBERS", icon: "👥" },
  { id: "membership", text: "MEMBERSHIP", icon: "📋" },
  { id: "payments", text: "PAYMENTS", icon: "💵" },
  { id: "payment-report", text: "PAYMENT REPORT", icon: "📄" },
  { id: "attendance", text: "ATTENDANCE", icon: "🖥️" },
];

const MenuSorting = ({ menuItems, updateMenuItemsOrder }) => {
  const [items, setItems] = useState(initialItems);

  const handleOnDragEnd = (result) => {
    if (!result.destination) return;

    const reorderedItems = Array.from(items);
    const [movedItem] = reorderedItems.splice(result.source.index, 1);
    reorderedItems.splice(result.destination.index, 0, movedItem);

    setItems(reorderedItems);
  };

  return (
    <div className="menu-sorting">
      <DragDropContext onDragEnd={handleOnDragEnd}>
        <Droppable droppableId="menu">
          {(provided) => (
            <ul
              className="menu-list"
              {...provided.droppableProps}
              ref={provided.innerRef}
            >
              {items.map(({ id, text, icon }, index) => (
                <Draggable key={id} draggableId={id} index={index}>
                  {(provided) => (
                    <li
                      className="menu-item"
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                    >
                      <span className="menu-icon">{icon}</span> {text}
                    </li>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </ul>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
}

export default MenuSorting;
