import React from "react";
function Hero() {
  return (
    <div className="container">
      <div className="container text-center mt-5 p-3">
        <h3>Technology</h3>
        <h6 className="text-muted mt-3 fs-4">Sleek,modern and inuitive trading platforms</h6>
        <p className="mt-3">
          Check our{" "}
          <a href="#">
            investment offerings{" "}
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </p>
      </div>
    </div>
  );
}
export default Hero;
