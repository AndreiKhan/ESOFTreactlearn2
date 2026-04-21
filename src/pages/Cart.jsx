import '@/pages/Cart.scss'
import { products } from '@/data/products'
import ProductCard from '@/components/ProductCard'

function Cart({cart, setCart, setPageType}) {
  const tax = 8;
  const cartProducts = products.filter(product => cart.has(product.id));

  const subtotal = cartProducts.reduce((summary, product) => {
    const quantity = cart.get(product.id);
    return summary + (product.price * quantity);
  }, 0);

  const taxAmount = subtotal * (tax / 100);

  const total = subtotal + taxAmount;

  return (
    <div className='cart'>
      <h2 className='cart__title'>Shopping Cart</h2>
      {cart.size === 0 ? (
        <div className='cart__empty'>
          <p className='cart__empty-text'>
            Your cart is empty
          </p>
          <a className='cart__empty-button primary-button' href='#' onClick={() => setPageType('tv')}>
            Continue Shopping
          </a>
        </div>
      ) : (
        <div className='cart__content'>
          <div className='cart__grid'>
            {cartProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product} listStyle={true}
                  cart={cart}
                  setCart={setCart}
                />
            ))}
          </div>
          <aside className='cart__order'>
            <h2 className='cart__order-title'>Order Summary</h2>
            <div className='cart__summary'>
              <div className='cart__summary-row'>
                <p className='cart__summary-name'>Subtotal</p>
                <p className='cart__summary-total'>${subtotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
              </div>
              <div className='cart__summary-row'>
                <p className='cart__summary-name'>Tax ({tax}%)</p>
                <p className='cart__summary-total'>${taxAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
              </div>
              <div className='cart__summary-row'>
                <p className='cart__summary-name'>Shipping</p>
                <p className='cart__summary-name'>Calculated at checkout</p>
              </div>
            </div>
            <div className='cart__total-row'>
              <p className='cart__total-text'>Total</p>
              <p className='cart__total-price'>${total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            </div>
            <div className='cart__buttons'>
              <button className='cart__proceed primary-button' type='button'>
                Proceed to Checkout
              </button>
              <a className='cart__proceed primary-button' href='#' onClick={() => setPageType('tv')}>
                Continue Shopping
              </a>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}

export default Cart
