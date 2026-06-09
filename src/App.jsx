import { useState } from "react";
import initialItems from "./data";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import ShoppingList from "./components/ShoppingList";
import NewItemForm from "./components/NewItemForm";
import "./App.css";

function App() {
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  function handleAddItem(newItem) {
    setItems((prev) => [...prev, newItem]);
  }

  const filteredItems = items.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      <header>
        <h1>Shopping List</h1>
      </header>

      <main>
        <section className="controls">
          <SearchBar search={search} onSearchChange={setSearch} />
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </section>

        <ShoppingList items={filteredItems} />

        <NewItemForm onAddItem={handleAddItem} />
      </main>
    </div>
  );
}

export default App;
