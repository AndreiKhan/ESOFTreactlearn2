import { useState } from 'react'
import '@/components/Dropdown.scss'
import dropdownArrow from '@/assets/images/dropdown-arrow.svg'

function Dropdown({ options, onChange }) {
  const [isOpen, setIsOpen] = useState(false)
  const [value, setValue] = useState(() => options[0])

  const onSelect = (option) => {
    setValue(option)
    onChange(option)
  }

  return (
    <div
      className='dropdown'
      onClick={() => setIsOpen(!isOpen)}
    >
      <p className='dropdown__input primary-input'>
        {value}
      </p>
      <img
        className={`dropdown__arrow ${isOpen ? 'dropdown__arrow--open' : ''}`}
        src={dropdownArrow}
        alt="arrow"
      />
      {isOpen && (
        <ul className='dropdown__options'>
          {options.map((option, index) => (
            <li
              className='dropdown__option'
              key={index}
              onClick={() => onSelect(option)}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default Dropdown
