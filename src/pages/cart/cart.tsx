import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/cartContext";
import "./cart.css";

const Cart: React.FC = () => {
  const { cart, removeFromCart, clearCart, increase, decrease } = useCart();

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const totalPrice = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="boshSavat container">
        <h3>Savat hozircha bo'sh</h3>
        <p>
          Asosiy sahifaga qarang – u yerga sizga yoqishi mumkin bo‘lgan
          tovarlarni jamladik
        </p>
        <Link to="/">
          <button>Bosh sahifaga o'tish</button>
        </Link>
      </div>
    );
  }

  return (
    <section className="savat container">
      <div className="savatMain">
        <div className="savatTitle">
          <h2>Savat</h2>
          <button className="clear" onClick={clearCart}>
            Tozalash
          </button>
        </div>
        <p className="productNum">{totalCount} ta tovar</p>

        <div className="savatPr">
          {cart.map((item) => (
            <div key={item.id} className="savatDec">
              <img src={item.img} alt={item.name} />
              <div className="savatDecInfo">
                <p>{item.name}</p>
                <button onClick={() => removeFromCart(item.id)}>X</button>
              </div>
              <div className="productPrice">
                <div className="productCount">
                  <button
                    disabled={item.quantity === 1}
                    onClick={() => decrease(item.id)}
                  >
                    -
                  </button>
                  <p>{item.quantity}</p>
                  <button onClick={() => increase(item.id)}>+</button>
                </div>
                <h5>{(Number(item.price) * item.quantity).toFixed(1)} $</h5>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="savatAside">
        <p>Tovarlar, {totalCount} dona</p>
        <div className="priceDec">
          <h3>Jami</h3>
          <h3>{totalPrice.toFixed(1)} $</h3>
        </div>
        <button className="submit">Buyurtma berish</button>
      </div>
    </section>
  );
};

export default Cart;