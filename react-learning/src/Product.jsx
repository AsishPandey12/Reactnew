import "./Product.css";
import Price from "./Price";

function Product({ title, descriptions, idx }) {
  const list = descriptions.map((description) => <li>{description}</li>);
  let oldPrices = ["Rs 12,499", "Rs 11,900", "Rs 1,599", "Rs 599"];
  let newPrices = ["Rs 8,999", "Rs 9,299", "Rs 899", "Rs 299"];
  return (
    <div className="Product">
      <h3>{title}</h3>
      <ul>{list}</ul>
      <Price oldPrice={oldPrices[idx]} newPrice={newPrices[idx]} />
    </div>
  );
}

export default Product;
