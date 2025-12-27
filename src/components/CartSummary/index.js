import {Component} from 'react'
import CartContext from '../../context/CartContext'
import PaymentPopup from '../PaymentPopup'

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
              <PaymentPopup />
            </div>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default CartSummary
