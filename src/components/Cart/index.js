import {Component} from 'react'
import CartContext from '../../context/CartContext'
import Header from '../Header'
import CartItem from '../CartItem'
import CartSummary from '../CartSummary'
import EmptyCartView from '../EmptyCartView'

import './index.css'

class Cart extends Component {
  render() {
    return (
      <CartContext.Consumer>
        {value => {
          const {cartList, removeAllCartItems} = value
          const showEmptyView = cartList.length === 0

          return (
            <>
              <Header />
              <div className="cart-container">
                {showEmptyView ? (
                  <EmptyCartView />
                ) : (
                  <div className="cart-content-container">
                    <div className="cart-header">
                      <h1 className="cart-heading">My Cart</h1>
                      <button
                        type="button"
                        className="remove-all-btn"
                        onClick={removeAllCartItems}
                      >
                        Remove All
                      </button>
                    </div>
                    <ul className="cart-list">
                      {cartList.map(eachCartItem => (
                        <CartItem
                          key={eachCartItem.id}
                          cartItemDetails={eachCartItem}
                        />
                      ))}
                    </ul>
                    <CartSummary />
                  </div>
                )}
              </div>
            </>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default Cart
