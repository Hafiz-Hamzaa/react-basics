function FoodItems() {
  let foodItems = ["Daal", "Sabzi", "Roti", "Ghee", "Salad"];
  return (
    <>
      <h1>Healthy Foods</h1>
      <ul className="list-group">
        {foodItems.map((item) => {
          return (
            <li key={item} className="list-group-item">
              {item}
            </li>
          );
        })}
      </ul>
    </>
  );
}
export default FoodItems;
