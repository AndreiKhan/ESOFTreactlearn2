import '@/components/MinMaxInput.scss'

function MinMaxInput({ min, max, setMin, setMax }) {
  return (
    <div className='min-max-input'>
      <input
        className='min-max-input__input primary-input'
        placeholder='0'
        value={min}
        onChange={(event) => setMin(event.target.value)}
      />
      <input
        className='min-max-input__input primary-input'
        placeholder='5000'
        value={max}
        onChange={(event) => setMax(event.target.value)}
      />
    </div>
  )
}

export default MinMaxInput
