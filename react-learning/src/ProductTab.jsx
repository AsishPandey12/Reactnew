import Product from "./Product.jsx";

function ProductTab() {
  let styles = {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItem: "center",
  };
  return (
    <div style={styles}>
      <Product
        title="Logitech Mx Master"
        descriptions={["8000 DPI", "5 Programmable buttons"]}
        idx={0}
      />
      <Product
        title="Apple Pencil (2nd Gen)"
        descriptions={["Intutive touch surface", "Designed for ipad pro"]}
        idx={1}
      />
      <Product
        title="Zebronics Zeb-transfer"
        descriptions={["Intutive touch surface", "Designed for ipad pro"]}
        idx={2}
      />
      <Product
        title="Portronics Toad 23"
        descriptions={["Wireless Mouse 2.4GHz", "Optical orientation"]}
        idx={3}
      />
    </div>
  );
}

export default ProductTab;
