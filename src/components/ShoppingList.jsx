import ItemCard from "./ItemCard";

function ShoppingList({ items }) {
  if (items.length === 0) {
    return <p className="no-results">No items found.</p>;
  }

  return (
    <div className="shopping-list">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}

export default ShoppingList;
