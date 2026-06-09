import { useState } from "react";
import { categories } from "../data";

const emptyForm = { name: "", category: "Produce", quantity: 1 };

function NewItemForm({ onAddItem }) {
  const [formData, setFormData] = useState(emptyForm);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!formData.name.trim()) return;
    onAddItem({
      ...formData,
      quantity: Number(formData.quantity),
      id: Date.now(),
    });
    setFormData(emptyForm);
  }

  const itemCategories = categories.filter((c) => c !== "All");

  return (
    <form className="new-item-form" onSubmit={handleSubmit}>
      <h2>Add New Item</h2>

      <div className="form-group">
        <label htmlFor="name">Item Name</label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="Enter item name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="category">Category</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          {itemCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="quantity">Quantity</label>
        <input
          id="quantity"
          name="quantity"
          type="number"
          min="1"
          value={formData.quantity}
          onChange={handleChange}
        />
      </div>

      <button type="submit">Add Item</button>
    </form>
  );
}

export default NewItemForm;
