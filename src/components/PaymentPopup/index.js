import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import {Component} from 'react'
import CartContext from '../../context/CartContext'

import './index.css'

class PaymentPopup extends Component {
  state = {isCodSelected: false, isOrderPlaced: false}

  onSelectCod = () => {
    this.setState({isCodSelected: true})
  }

  onConfirmOrder = () => {
    this.setState({isOrderPlaced: true})
  }

  render() {
    const {isCodSelected, isOrderPlaced} = this.state

    return (
      <CartContext.Consumer>
        {value => {
          const {cartList} = value
          const totalItems = cartList.length
          const totalPrice = cartList.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0,
          )

          return (
            <Popup
              modal
              trigger={
                <button type="button" className="checkout-button">
                  Checkout
                </button>
              }
            >
              {() => (
                <div className="popup-container">
                  {isOrderPlaced ? (
                    <p className="success-text">
                      Your order has been placed successfully
                    </p>
                  ) : (
                    <>
                      <h1>Payment Method</h1>

                      <label>
                        <input type="radio" disabled /> Card
                      </label>
                      <label>
                        <input type="radio" disabled /> Net Banking
                      </label>
                      <label>
                        <input type="radio" disabled /> UPI
                      </label>
                      <label>
                        <input type="radio" disabled /> Wallet
                      </label>
                      <label>
                        <input
                          type="radio"
                          name="payment"
                          onChange={this.onSelectCod}
                        />
                        Cash on Delivery
                      </label>

                      <div className="summary">
                        <p>{totalItems} Items</p>
                        <p>Total: Rs {totalPrice}/-</p>
                      </div>

                      <button
                        type="button"
                        disabled={!isCodSelected}
                        onClick={this.onConfirmOrder}
                      >
                        Confirm Order
                      </button>
                    </>
                  )}
                </div>
              )}
            </Popup>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default PaymentPopup
