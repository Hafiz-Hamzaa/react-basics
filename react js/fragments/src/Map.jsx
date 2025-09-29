function Map() {
  let products = [
    { id: 1, name: "Laptop", price: 1000 },
    { id: 2, name: "Mobile", price: 500 },
    { id: 3, name: "Headphones", price: 100 },
    { id: 4, name: "Handfree", price: 600 },
  ];
  return <>
  <h1>Products</h1>
     <ul className="list-group">
        {products.map((item)=>{
            return <li key={item.id} className="list-group-item">{item.name} - {item.price}</li>
        })}
      </ul>
  </>;
}
export default Map;
