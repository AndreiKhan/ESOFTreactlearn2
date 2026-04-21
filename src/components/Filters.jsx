import { useState } from 'react'
import '@/components/Filters.scss'
import Dropdown from '@/components/Dropdown'
import MinMaxInput from '@/components/MinMaxInput'

function Filters({ brands, brand, min, max, onApply }) {
  const [filterBrand, setFilterBrand] = useState(brand)
  const [filterMin, setFilterMin] = useState(min)
  const [filterMax, setFilterMax] = useState(max)

  const applyFilters = () => {
    onApply({
      brand: filterBrand,
      min: filterMin,
      max: filterMax 
    })
  }

  return (
    <form className='filters'>
      <h3 className='filters__title'>
        Filters
      </h3>
      <div className='filters__filters'>
        <div className='filters__filter'>
          <label className='filters__label'>
            Brand
          </label>
          <Dropdown
            options={brands}
            onChange={setFilterBrand}
          />
        </div>
        <div className='filters__filter'>
          <label className='filters__label'>
            Price Range
          </label>
          <MinMaxInput
            min={filterMin}
            max={filterMax}
            setMin={setFilterMin}
            setMax={setFilterMax}
          />
        </div>
        <button
          className='filters__button primary-button'
          type='button'
          onClick={applyFilters}
        >
          Apply Filters
        </button>
      </div>
    </form>
  )
}

export default Filters
