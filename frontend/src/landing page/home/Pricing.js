import React from 'react';

function Pricing() {
  return (
    <div className="container p-5 mb-5">
      <div className="row align-items-center">
        
        {/* Left side: heading + description */}
        <div className="col-6 p-5">
          <h1 className="mb-3">Unbeatable Pricing</h1>
          <p>
            We pioneered the concept of discount broking and price transparency in India. 
            Flat fees and no hidden Charges
          </p>
          <a href=" " className="mr-5">
            See pricing <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>

        {/* Right side: two boxes */}
        <div className="col-6">
          <div className="row text-center">
            <div className="col p-2 border">
              <h1 className="mb-3">0 Rs</h1>
              <p>Free equity delivery and<br/> direct mutual funds</p>
            </div>
            <div className="col p-2 border">
              <h1 className="mb-3">0 Rs</h1>
              <p>Free equity delivery and direct mutual funds</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Pricing;
