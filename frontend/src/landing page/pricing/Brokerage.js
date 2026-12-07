import React from 'react';

function Brokerage() {
  return (
    <div className="container mb-5 p-5">

      {/* Section heading */}
      <div className="row border-top pt-5 mb-4">
        <h2 className="text-center mb-2">Brokerage Charges</h2>
        <p className="text-center text-muted">
          Simple, flat-fee structure — no percentage-based charges, no surprises.
        </p>
      </div>

      {/* Brokerage table */}
      <div className="row justify-content-center mb-5">
        <div className="col-lg-10">
          <div className="table-responsive">
            <table className="table table-bordered text-center align-middle">
              <thead className="table-light">
                <tr>
                  <th scope="col">Segment</th>
                  <th scope="col">Brokerage</th>
                  <th scope="col">STT / CTT</th>
                  <th scope="col">Exchange Charges</th>
                  <th scope="col">GST</th>
                  <th scope="col">SEBI Charges</th>
                  <th scope="col">Stamp Duty</th>
                </tr>
              </thead>
              <tbody className="text-muted">
                <tr>
                  <td><strong>Equity Delivery</strong></td>
                  <td>Zero brokerage</td>
                  <td>0.1% on buy &amp; sell</td>
                  <td>NSE: 0.00297%<br />BSE: 0.00375%</td>
                  <td>18% on brokerage + fees</td>
                  <td>₹10/crore</td>
                  <td>0.015% on buy</td>
                </tr>
                <tr>
                  <td><strong>Equity Intraday</strong></td>
                  <td>₹20 or 0.03% (whichever is lower)</td>
                  <td>0.025% on sell</td>
                  <td>NSE: 0.00297%<br />BSE: 0.00375%</td>
                  <td>18% on brokerage + fees</td>
                  <td>₹10/crore</td>
                  <td>0.003% on buy</td>
                </tr>
                <tr>
                  <td><strong>Futures</strong></td>
                  <td>₹20 or 0.03% (whichever is lower)</td>
                  <td>0.02% on sell</td>
                  <td>NSE: 0.002%</td>
                  <td>18% on brokerage + fees</td>
                  <td>₹10/crore</td>
                  <td>0.002% on buy</td>
                </tr>
                <tr>
                  <td><strong>Options</strong></td>
                  <td>Flat ₹20 per order</td>
                  <td>0.1% on sell (on premium)</td>
                  <td>NSE: 0.053%</td>
                  <td>18% on brokerage + fees</td>
                  <td>₹10/crore</td>
                  <td>0.003% on buy</td>
                </tr>
                <tr>
                  <td><strong>Direct Mutual Funds</strong></td>
                  <td>Zero brokerage</td>
                  <td>—</td>
                  <td>—</td>
                  <td>—</td>
                  <td>—</td>
                  <td>—</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Call-to-action row */}
      <div className="row text-center">
        <div className="col">
          <p className="text-muted mb-3">
            Want to calculate exact charges for your trade?
          </p>
          <a href="/signup" className="btn btn-primary px-5 py-3 fs-5">
            Open Free Account
          </a>
        </div>
      </div>

    </div>
  );
}

export default Brokerage;