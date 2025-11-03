import React from 'react'

const Header = () => {
  return (
    <div>
       <div>
        {/* Top Info Row */}
      <div className="row bg-light text-center align-items-center py-3 border-bottom">
        <div className="col-md-2">
          <img src='/Logo.png' alt="Hospital Logo" style={{ height: "100px" }} />
        </div>
        <div className="col-md-3">
          <p className="mb-0 fw-semibold text-secondary">Mon - Fri: 08:00 - 19:00</p>
          <p className="mb-0 text-muted">Sat & Sun: Closed</p>
        </div>
        <div className="col-md-3">
          <p className="mb-0 fw-semibold text-secondary">+0800 2336 7811</p>
          <p className="mb-0 text-muted">office@medicare.com</p>
        </div>
        <div className="col-md-4">
          <p className="mb-0 fw-semibold text-secondary">27th Avenue</p>
          <p className="mb-0 text-muted">Pune, 410501</p>
        </div>
      </div>
     </div>
    </div>
  )
}

export default Header
