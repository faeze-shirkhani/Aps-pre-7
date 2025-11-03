import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import HomePage from "./components/HomePage/homePage";
import data from "../material/data.json";
import BasketPage from "./components/BasketPage/BasketPage";
import { v4 as uuid } from "uuid";
import { useSelector } from "react-redux";

const prepareData = data.map((d) => ({
  ...d,
  id: uuid(),
}));

function App() {
  const product = useSelector((state) => state.product);

  const totalQuantity = product.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = product.reduce((acc, item) => {
    const price = item.offPrice
      ? parseInt(item.offPrice)
      : parseInt(item.price);
    const quantity = item.quantity > 1 ? item.quantity : 1;
    return acc + price * quantity;
  }, 0);
  return (
    <BrowserRouter>
      <Header totalPrice={totalPrice} totalQuantity={totalQuantity} />
      <Routes>
        <Route path="/" element={<HomePage data={prepareData} />} />
        <Route
          path="/basket"
          element={<BasketPage totalPrice={totalPrice} />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
