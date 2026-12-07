import React from 'react';

function Education() {
  return (
    <div className="container mb-5">
      <div className="row">
        
        {/* Left column with image */}
        <div className="col-6">
          <img src="media/images/education.svg" alt="Education" />
        </div>
        
        {/* Right column with text content */}
        <div className="col-6">
          <h1 className="mb-3">Free and open market education</h1>
          
          <p>
            Varsity, the largest online stock market education book in the world 
            covering everything from the basics to advanced trading.
          </p>
          <a href="" style={{ textDecoration: 'none' }}>
            Varsity <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
          
          <p className="mt-5">
            TradingQ&amp;A, the most active trading and investment community in India.
          </p>
          <a href="" style={{ textDecoration: 'none' }} className='mb-5'>
            TradingQ&amp;A <i className="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
