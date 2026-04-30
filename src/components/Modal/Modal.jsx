import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import '@/components/Modal/Modal.scss'
import close from '@/assets/images/close-white.svg'

function Modal() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    const closeOnEsc = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('keydown', closeOnEsc)
    return () => document.removeEventListener('keydown', closeOnEsc)
  }, [isOpen])

  return (
    <>
      <button className='modal__button primary-button' type='button' onClick={() => setIsOpen(true)}>
        Показать модалку
      </button>
      {isOpen && createPortal(
        <div className='modal__overlay'>
          <div className='modal__window'>
            <button className='modal__close' type='button' onClick={() => setIsOpen(false)}>
              <img src={close} alt="close" />
            </button>
            <p className='modal__text'>Это модальное окно</p>
          </div>
        </div>,
        document.getElementById('modal-root')
      )}
    </>
  )
}

export default Modal
