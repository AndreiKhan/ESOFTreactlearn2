import '@/components/Pagination/Pagination.scss'

function Pagination({ totalPages, page, onChange }) {
  return (
    <nav className='pagination'>
      <button
        className='pagination__button primary-button'
        type='button'
        disabled={page === 1}
        onClick={() => onChange(page - 1)}  
      >
        Previous
      </button>
      {Array.from({ length: totalPages }, (_, index) => index + 1).map((pageNumber) => 
        <button
          key={pageNumber}
          className={`pagination__button ${page === pageNumber ? 'pagination__button--active' : ''} primary-button`}
          type='button'
          onClick={() => onChange(pageNumber)}
        >
          {pageNumber}
        </button>
      )}
      <button
        className='pagination__button primary-button'
        type='button'
        disabled={page === totalPages}
        onClick={() => onChange(page + 1)}
      >
        Next
      </button>
    </nav>
  )
}

export default Pagination
