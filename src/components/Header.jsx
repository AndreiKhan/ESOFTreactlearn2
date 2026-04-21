import '@/components/Header.scss'
import cartIcon from '@/assets/images/cart.svg'
import profile from '@/assets/images/profile.svg'

function HeaderCategories({pageType, setPageType}) {
  const categories = [
    {id: 1, label: 'TV', value: 'tv'},
    {id: 2, label: 'Phone', value: 'phone'},
    {id: 3, label: 'Laptop', value: 'laptop'},
  ]

  return (
    <>
      {categories.map((category) => (
        <a
          className={`header__link ${pageType === category.value ? 'header__link--active' : ''}`}
          href='#'
          onClick={() => setPageType(category.value)}
          key={category.id}
        >
          {category.label}
        </a>
      ))}
    </>
  )
}

function Header({cart, pageType, setPageType}) {
  const counter = Array.from(cart.values()).reduce((summary, quantity) => summary + quantity, 0);

  return (
    <header className='header center'>
      <div className='header__content'>
        <div className='header__left'>
          <a className='header__logo' href="#" onClick={() => setPageType('tv')}>
            TechStore
          </a>
          <nav className='header__nav header__nav--desktop'>
            <HeaderCategories pageType={pageType} setPageType={setPageType} />
          </nav>
        </div>
        <div className='header__right'>
          <a className='header__icon' href="#" onClick={() => setPageType('cart')}>
            <img src={cartIcon} alt="cart" />
            {counter !== 0 && (
              <span className='header__product-counter'>
                {counter}
              </span>
            )}
          </a>
          <button className='header__icon' type='button'>
            <img src={profile} alt="profile" />
          </button>
        </div>
      </div>
      <div className='header__nav header__nav--mobile'>
        <HeaderCategories pageType={pageType} setPageType={setPageType}  />
      </div>
    </header>
  )
}

export default Header
