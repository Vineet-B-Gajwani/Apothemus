import React from "react";


function Hero() {
  return (
    <div className='container p-5 mb-5'>
      <div className='row text-center'>
        <img src='media/images/homeHero.png' alt='Hero' ></img>
        <h1 className="mt-5">Invest In Everything</h1>
        <p>Online platform to invest in stocks, mutual funds, and more!</p>
        <button style={{width:'20%', margin:'0 auto'}}className="fs-5 btn btn-primary p-3">Sign Up now!</button>
      </div>
      
    </div>
  );
}

export default Hero;