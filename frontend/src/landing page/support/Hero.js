import React from 'react';

function Hero() {
  return (
    <div className="container p-5 mb-3">
      <div className="row text-center p-5 border-bottom">
        <h1 className="mb-3">Support Portal</h1>
        <p className="text-muted fs-5">
          We're here to help. Search our knowledge base or raise a ticket below.
        </p>
      </div>

      {/* Quick-help topics */}
      <div className="row text-center g-4 mt-4">

        <div className="col-md-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <i className="fa fa-user-circle-o fa-3x mb-3" aria-hidden="true" style={{ color: '#387ed1' }}></i>
            <h5 className="fw-bold">Account &amp; KYC</h5>
            <p className="text-muted small">Opening, modifications, and KYC-related queries.</p>
            <a href="#create-ticket" className="text-decoration-none">
              Raise a ticket <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <div className="col-md-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <i className="fa fa-money fa-3x mb-3" aria-hidden="true" style={{ color: '#387ed1' }}></i>
            <h5 className="fw-bold">Funds &amp; Transfers</h5>
            <p className="text-muted small">Withdrawals, deposits, and payment issues.</p>
            <a href="#create-ticket" className="text-decoration-none">
              Raise a ticket <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <div className="col-md-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <i className="fa fa-line-chart fa-3x mb-3" aria-hidden="true" style={{ color: '#387ed1' }}></i>
            <h5 className="fw-bold">Trading &amp; Orders</h5>
            <p className="text-muted small">Order placement, execution, and rejection queries.</p>
            <a href="#create-ticket" className="text-decoration-none">
              Raise a ticket <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <div className="col-md-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <i className="fa fa-bar-chart fa-3x mb-3" aria-hidden="true" style={{ color: '#387ed1' }}></i>
            <h5 className="fw-bold">Holdings &amp; Reports</h5>
            <p className="text-muted small">Portfolio, P&amp;L, tax reports, and statements.</p>
            <a href="#create-ticket" className="text-decoration-none">
              Raise a ticket <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <div className="col-md-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <i className="fa fa-shield fa-3x mb-3" aria-hidden="true" style={{ color: '#387ed1' }}></i>
            <h5 className="fw-bold">Security &amp; Login</h5>
            <p className="text-muted small">Password resets, 2FA, and account security.</p>
            <a href="#create-ticket" className="text-decoration-none">
              Raise a ticket <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <div className="col-md-4">
          <div className="p-4 border rounded shadow-sm h-100">
            <i className="fa fa-file-text-o fa-3x mb-3" aria-hidden="true" style={{ color: '#387ed1' }}></i>
            <h5 className="fw-bold">Brokerage &amp; Charges</h5>
            <p className="text-muted small">Charge clarifications, billing, and fee disputes.</p>
            <a href="#create-ticket" className="text-decoration-none">
              Raise a ticket <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Hero;