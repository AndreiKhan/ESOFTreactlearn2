import { useState, useEffect } from 'react'
import '@/app/Container.scss'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import TvListing from '@/pages/TvListing'
import LaptopListing from '@/pages/LaptopListing'
import PhoneListing from '@/pages/PhoneListing'
import Cart from '@/pages/Cart'

const readCartFromStorage = () => {
  try {
    const sessionCart = sessionStorage.getItem('cart')
    if (!sessionCart) {
      return new Map()
    }
    const parsedSessionCart = JSON.parse(sessionCart)
    
    return new Map(parsedSessionCart)
  } catch {
    return new Map()
  }
}

function Content({ pageType, cart, setCart, setPageType }) {
  return (
    <>
      {pageType === 'tv' &&
        <TvListing
          cart={cart}
          setCart={setCart}
          pageType={pageType}
          setPageType={setPageType}
        />
      }
      {pageType === 'phone' &&
        <PhoneListing
          cart={cart}
          setCart={setCart}
          pageType={pageType}
          setPageType={setPageType}
        />
      }
      {pageType === 'laptop' &&
        <LaptopListing
          cart={cart}
          setCart={setCart} 
          pageType={pageType}
          setPageType={setPageType}
        />
      }
      {pageType === 'cart' &&
        <Cart
          cart={cart}
          setCart={setCart}
          setPageType={setPageType}
        />
      }
    </>
  )
}

function Container() {
  const [pageType, setPageType] = useState('tv')
  const [cart, setCart] = useState(readCartFromStorage)

  useEffect(() => {
    sessionStorage.setItem('cart', JSON.stringify(Array.from(cart)))
  }, [cart])

  return (
    <>
      <Header
        cart={cart}
        pageType={pageType}
        setPageType={setPageType}
      />
      <main className='center'>
      <Content
        cart={cart}
        setCart={setCart}
        pageType={pageType}
        setPageType={setPageType}
      />
      </main>
      <Footer />
    </>
  )
}

export default Container
