function ItemCard({ item }) {
  return (
    <div className="item-card">
      <h3>{item.name}</h3>
      <p className="item-category">{item.category}</p>
      <p className="item-quantity">Qty: {item.quantity}</p>
    </div>
  );
}

export default ItemCard;
