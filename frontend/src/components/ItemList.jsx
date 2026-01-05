import React from "react";
import API from "../api/api";

const ItemList = ({ items, setItems }) => {

  const deleteItem = async (id) => {
    await API.delete(`/items/${id}`);
    setItems(items.filter(i => i._id !== id));
  };

  const toggleComplete = async (item) => {
    const res = await API.put(`/items/${item._id}`, { completed: !item.completed });
    setItems(items.map(i => i._id === item._id ? res.data : i));
  };

  return (
    <div>
      {items.map(item => (
        <div key={item._id} className="flex justify-between items-center border p-2 mb-2 rounded">
          <div>
            <h3 className={item.completed ? "line-through" : ""}>{item.title}</h3>
            <p>{item.description}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => toggleComplete(item)} className="bg-yellow-500 p-1 rounded">
              {item.completed ? "Undo" : "Complete"}
            </button>
            <button onClick={() => deleteItem(item._id)} className="bg-red-500 p-1 rounded">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemList;
