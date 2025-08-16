import Header from '../Header'
import CartListView from '../CartListView'

import CartContext from '../../context/CartContext'
import EmptyCartView from '../EmptyCartView'

import './index.css'

const Cart = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList, removeAllCartItems} = value
      const showEmptyView = cartList.length === 0
      // TODO: Update the functionality to remove all the items in the cart
      const total = cartList
        .map(x => x.quantity * x.price)
        .reduce((x, y) => x + y, 0)
      return (
        <>
          <Header />
          <div className="cart-container">
            {showEmptyView ? (
              <EmptyCartView />
            ) : (
              <div className="cart-content-container">
                <h1 className="cart-heading">My Cart</h1>
                <CartListView />
                {/* TODO: Add your code for Cart Summary here */}
                <h1>Order Total: Rs {total}</h1>
                <button onClick={removeAllCartItems}>Remove All</button>
                {cartList.length>0 && <p>{cartList.length} Items in cart</p>}
                <button>Checkout</button>
              </div>
            )}
          </div>
        </>
      )
    }}
  </CartContext.Consumer>
)
export default Cart
