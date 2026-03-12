import React from 'react'
import '../components.css'
import shop from '../../assets/shop.svg'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/cartContext'

interface HeaderProps {
  search: string;
  setSearch: (value: string) => void;
}

const Header: React.FC<HeaderProps> = ({ search, setSearch }) => {
  const { cart } = useCart();

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header>
        <div className="headerMain container">
          <Link className="link" to={'/'}>
            <h1>Wildberries</h1>
          </Link>

          <input 
            placeholder="Wildberries platformasida topish"
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <Link className="korzinkaLink" to={"/savat"}>
            <div className="korzinka">
              <img src={shop} alt="icon" />
              <p>Savat</p>

              {totalCount > 0 && (
                <span className="cartBadge">
                  {totalCount > 10 ? "10+" : totalCount}
                </span>
              )}
            </div>
          </Link>
        </div>
      </header>
    </>
  );
}

export default Header;