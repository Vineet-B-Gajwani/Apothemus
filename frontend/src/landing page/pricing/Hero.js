import React from 'react';

function Hero() {
  return (
    <div className="container p-5 mb-3">
      <div className="row text-center p-5">
        <h1 className="mb-3">Transparent, Fair Pricing</h1>
        <p className="text-muted fs-5">
          We pioneered discount broking in India. Flat fees, zero hidden charges — always.
        </p>
      </div>

      {/* Three pricing image cards */}
      <div className="row text-center justify-content-center g-4 mb-5">
        {/* Free equity delivery */}
        <div className="col-md-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <img src="media/images/pricing0.svg" alt="Free" style={{ height: '120px', marginBottom: '16px' }} />
            <h2 className="fw-bold mb-1">₹0</h2>
            <p className="text-muted">Free equity delivery &amp; direct mutual funds</p>
          </div>
        </div>

        {/* Equity intraday */}
        <div className="col-md-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <img src="media/images/pricingEquity.svg" alt="Equity" style={{ height: '120px', marginBottom: '16px' }} />
            <h2 className="fw-bold mb-1">₹20</h2>
            <p className="text-muted">Flat fee for equity intraday &amp; F&amp;O orders</p>
          </div>
        </div>

        {/* Mutual funds */}
        <div className="col-md-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <img src="media/images/pricingMF.svg" alt="Mutual Funds" style={{ height: '120px', marginBottom: '16px' }} />
            <h2 className="fw-bold mb-1">₹0</h2>
            <p className="text-muted">Free direct mutual fund investments</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;