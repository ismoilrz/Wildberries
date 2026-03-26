import React from "react"; 
import { useGet } from "../../hooks/hooks";
import { useCart } from "../../context/cartContext";
import './home.css'
import Skeleton from "../../components/loading/loading";

interface Product {
  id: string | number; 
  name: string;
  price: string | number;
  img: string;
}

interface HomeProps {
  search: string;
}

const Home: React.FC<HomeProps> = ({ search }) => {
  const { addToCart } = useCart();
  
  const { data = [], isLoading, isError, error } = useGet<Product[]>("dxfcgvhbj", "product");

  const filteredData = (data || []).filter((item) => 
    item?.name?.toLowerCase().includes(search.toLowerCase())
  );

  if (isLoading) {
    return (
      <div className="SkFor container">
        {Array.from({ length: 18 }).map((_, i) => (
          <Skeleton key={i} />
        ))}
      </div>
    );
  }

  if (isError) {
    const errorMessage = error instanceof Error ? error.message : "Noma'lum xato yuz berdi";
    return <h2 className="container">Xato: {errorMessage}</h2>;
  }

  return (
    <section className="carts container">
      {filteredData.length > 0 ? (
        filteredData.map((item) => (
          <div key={item.id} className="cart">
            <div className="cartImg">
              <img src={item.img} alt={item.name} />
            </div>
            <p>{item.name}</p>
            <button onClick={() => addToCart(item)}>
              {Number(item.price).toLocaleString()} $
            </button>
          </div>
        ))
      ) : (
        <h3 className="container">Hech narsa topilmadi...</h3>
      )}
    </section>
  );
};

export default Home;