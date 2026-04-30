import { useState, useEffect } from 'react'
import '@/components/SpecialDeal.scss'
import close from '@/assets/images/close-white.svg'
import clock from '@/assets/images/clock.svg'

const initialSeconds = 3599

function SpecialDeal() {
  const [isClosed, setIsClosed] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds)
  const [isRunning, setIsRunning] = useState(true)

  const hours = Math.floor(secondsLeft / 3600)
  const minutes = Math.floor((secondsLeft % 3600) / 60)
  const seconds = secondsLeft % 60
  const timer = `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`

  const restart = () => {
    setSecondsLeft(initialSeconds)
    if (secondsLeft === 0) {
      setIsRunning(true)
    }
  }

  useEffect(() => {
    if (!isRunning) {
      return
    }

    const timerInterval = setInterval(() => {
      setSecondsLeft((previousSeconds) => (previousSeconds > 0 ? previousSeconds - 1 : 0))
    }, 1000)

    return () => clearInterval(timerInterval)
  }, [isRunning])

  useEffect(() => {
    if (secondsLeft === 0) {
      setIsRunning(false)
    }
  }, [secondsLeft])

  if (isClosed) {
    return null
  }

  return (
    <div className='special-deal'>
      <div className='special-deal__header'>
        <img className='special-deal__img' src={clock} alt="clock" />
        <h3 className='special-deal__title'>
          Special Deal!
        </h3>
      </div>
      <p className='special-deal__text'>
        Register now to unlock exclusive offers and discounts
      </p>
      <div className='special-deal__offer'>
        <p className='special-deal__text'>Offer expires in:</p>
        <p className='special-deal__time'>
          { secondsLeft === 0 ?
            'таймер истек' :
            timer
          }
        </p>
      </div>
      <button className='special-deal__close' type='button' onClick={() => setIsClosed(true)}>
        <img src={close} alt="close" />
      </button>
      <div className='special-deal__buttons'>
        <button className='special-deal__button primary-button'
          type='button'
          onClick={() => setIsRunning(!isRunning)}
          disabled={secondsLeft === 0}
        >
          { isRunning ?
            'Стоп' :
            'Возобновить' 
          }
        </button>
        <button
          className={`special-deal__button ${secondsLeft === 0 ? 'special-deal__button--active' : ''} primary-button`}
          onClick={restart} type='button'
        >
          Рестарт
        </button>
      </div>
    </div>
  )
}

export default SpecialDeal
