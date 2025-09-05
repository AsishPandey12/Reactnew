function MessageBox({ userName, textColor }) {
  let styles = { color: textColor };
  return <h1 style={styles}>Hello, {userName}</h1>;
}

export default MessageBox;

// // const list = features.map((feature) => <li>{feature}</li>);
// let isDiscount = price >= 30000;
// let styles = { backgroundColor: isDiscount ? "lightPink" : "" };
