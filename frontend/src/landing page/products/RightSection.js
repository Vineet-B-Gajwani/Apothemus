import React from 'react';


function RightSection({ imageURL, productName, productDescription, learnMore }) {
  return (
    <div className="container mt-3">
      <div className="row p-3">   
        
        {/* Left column with text */}
        <div className="col-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div>
            <a href={learnMore} style={{ marginLeft: "50px" }}>
              Learn More
            </a>
          </div>
        </div>
        
        {/* Right column with image */}
        <div className="col-6">
          <img src={imageURL} alt={productName} style={{ maxWidth: "100%" }} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
