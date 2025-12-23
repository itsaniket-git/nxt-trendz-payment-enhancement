import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import CartContext from '../../context/CartContext'

import './index.css'

const Header = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <CartContext.Consumer>
      {value => {
        const {cartList} = value
        const cartItemsCount = cartList.length

        return (
          <nav className="nav-header">
            <div className="nav-content">
              <div className="nav-bar-mobile-logo-container">
                <Link to="/">
                  <img
                    className="website-logo"
                    src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
                    alt="website logo"
                  />
                </Link>
                <button
                  type="button"
                  className="nav-mobile-btn"
                  onClick={onClickLogout}
                >
                  <img
                    src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-log-out-img.png"
                    alt="nav logout"
                    className="nav-bar-image"
                  />
                </button>
              </div>
              <div className="nav-bar-large-container">
                <Link to="/">
                  <img
                    className="website-logo"
                    src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
                    alt="website logo"
                  />
                </Link>
                <ul className="nav-menu">
                  <li className="nav-menu-item">
                    <Link to="/" className="nav-link">
                      Home
                    </Link>
                  </li>
                  <li className="nav-menu-item">
                    <Link to="/products" className="nav-link">
                      Products
                    </Link>
                  </li>
                  <li className="nav-menu-item">
                    <Link to="/cart" className="nav-link">
                      Cart
                      {cartItemsCount > 0 && (
                        <span className="cart-count-badge">
                          {cartItemsCount}
                        </span>
                      )}
                    </Link>
                  </li>
                </ul>
                <button
                  type="button"
                  className="logout-desktop-btn"
                  onClick={onClickLogout}
                >
                  Logout
                </button>
              </div>
            </div>
          </nav>
        )
      }}
    </CartContext.Consumer>
  )
}

export default withRouter(Header)
