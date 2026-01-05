import React, { useEffect, useState } from "react";
import API from "../api/api";
import Header from "../components/Header";
import Dashboard from "../components/Dashboard";
import ItemForm from "../components/ItemForm";
import ItemList from "../components/ItemList";

const Home = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    const fetchItems = async () => {
      const res = await API.get("/items");
      setItems(res.data);
    };
    fetchItems();
  }, []);

  return (
    <div>
      <Header />
      <div className="max-w-2xl mx-auto mt-4 p-4">
        <Dashboard />
        <ItemForm addItem={(item) => setItems([item, ...items])} />
        <ItemList items={items} setItems={setItems} />
      </div>
    </div>
  );
};

export default Home;
