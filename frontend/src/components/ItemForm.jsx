import React, { useState } from "react";
import API from "../api/api";

const ItemForm = ({ addItem }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await API.post("/items", { title, description });
    addItem(res.data);
    setTitle("");
    setDescription("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-4">
      <input type="text" placeholder="Title" value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="p-2 border rounded" required />
      <input type="text" placeholder="Description" value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="p-2 border rounded" />
      <button type="submit" className="bg-green-600 text-white p-2 rounded">Add Item</button>
    </form>
  );
};

export default ItemForm;
