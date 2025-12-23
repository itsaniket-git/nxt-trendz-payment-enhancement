import {Component} from 'react'
import {Link} from 'react-router-dom'
import CartContext from '../../context/CartContext'

import './index.css'

class CartSummary extends Component {
  render() {
    return (
      <CartContext.Consumer>
        {value => {
          const {cartList} = value
          let total = 0
          cartList.forEach(eachCartItem => {
            total += eachCartItem.price * eachCartItem.quantity
          })

          const itemsCount = cartList.length

          return (
            <div className="cart-summary-container">
              <div className="order-total-value">
                <h1 className="order-total-label">Order Total:</h1>
                <h1 className="total-price" data-testid="total-price">
                  Rs {total}/-
                </h1>
              </div>
              <p className="total-items">{itemsCount} Items in cart</p>
              <Link to="/products">
                <button type="button" className="checkout-button">
                  Checkout
                </button>
              </Link>
            </div>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default CartSummary
