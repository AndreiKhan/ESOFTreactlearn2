import { useState } from 'react'
import '@/pages/TvListing.scss'
import Filters from '@/components/Filters'
import SpecialDeal from '@/components/SpecialDeal'
import Dropdown from '@/components/Dropdown'
import ProductCard from '@/components/ProductCard'
import { products } from '@/data/products'

const sorts = ['Low to High', 'High to Low']
const categoryProducts = products.filter((product) => product.category === 'laptop')
const brands = ['All Brands', ...new Set(categoryProducts.map(product => product.brand))];

function LaptopListing({ cart, setCart }) {
  const [sort, setSort] = useState('Low to High')
  const [brand, setBrand] = useState('All Brands')
  const [min, setMin] = useState('')
  const [max, setMax] = useState('')
  const [visibleProducts, setVisibleProducts] = useState(categoryProducts)

  const applyFilters = (brand, min, max, sort) => {
    const minNum = min === '' ? 0 : Number(min)
    const maxNum = max === '' ? 5000 : Number(max)
    const direction = sort === 'Low to High' ? 1 : -1

    const filtered = categoryProducts
      .filter((product) => brand === 'All Brands' || product.brand === brand)
      .filter((product) => product.price >= minNum && product.price <= maxNum)

    const sorted = [...filtered].sort((a, b) => (a.price - b.price) * direction)

    setVisibleProducts(sorted)
  }

  const applyChanges = ({ brand, min, max }) => {
    setBrand(brand)
    setMin(min)
    setMax(max)
    applyFilters(brand, min, max, sort)
  }

  const applySort = (newSort) => {
    setSort(newSort)
    applyFilters(brand, min, max, newSort)
  }

  return (
    <div className='home'>
      <aside className='home__filter'>
        <Filters
          brands={brands}
          brand={brand}
          min={min}
          max={max}
          onApply={applyChanges}
        />
        <SpecialDeal />
      </aside>
      <div className='home__container'>
        <div className='home__header'>
          <p className='home__quantity'>
            {visibleProducts.length} products
          </p>
          <div className='home__sort'>
            <p className='home__sort-label'>Sort by:</p>
            <Dropdown
              options={sorts}
              onChange={applySort}
            />
          </div>
        </div>
        <div className='home__catalog'>
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              cart={cart}
              setCart={setCart}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default LaptopListing
