import React from 'react';
function Footer() {
    return ( 
      <div style={{backgroundColor:"rgb(250,250,250)"}}>
        <div className='container border-top mt-5' >
            <div className='row mt-2'>
                <div className='col'>
                    <img src="media/images/logo.svg" style={{width:'50%'}}></img>
                    <p>&copy; 2010 - 2024, Not Zerodha Broking Ltd. All rights reserved.</p>
                </div>
                <div className='col'>
                    <p>Company</p>
                    <a href="">About</a>
                    <br></br>
                    <a href="">Products</a>
                    <br></br>
                    <a href="">Pricing</a>
                    <br></br>
                    <a href="">Referral programme</a>
                    <br></br>
                    <a href="">Careers</a>
                    <br></br>
                    <a href="">Zerodha tech</a>
                    <br></br>
                    <a href="">Press & media</a>
                    <br></br>
                    <a href="">Zerodha cares (CSR)</a>
                </div>
                <div className='col'>
                    <p>Support</p>
                    
                        <a href="">Contact</a>
                        <br />
                        <a href="">Support portal</a>
                        <br />
                        <a href="">Z-Connect blog</a>
                        <br />
                        <a href="">List of charges</a>
                        <br />
                        <a href="">Downloads & resources</a>

                </div>
                <div className='col'>
                    <p>Account</p>
                
                    <a href="">Open an account</a>
                    <br/>
                    <a href="">Fund transfer</a>
                    <br/>
                    <a href="">60 day challenge</a>

                </div>
            </div>
            <div className="container mt-5 ">
      <div className="row">
        <div className="col-12 text-muted small" style={{ lineHeight: '1.6' }}>
          
          <p>
            <strong>Zerodha Broking Ltd.</strong>: Member of NSE &amp; BSE — SEBI Registration no.: INZ000031633
            <br />
            <strong>CDSL:</strong> Depository services through Zerodha Securities Pvt. Ltd. — SEBI Registration no.: IN-DP-100-2015
            <br />
            <strong>Commodity Trading:</strong> Zerodha Commodities Pvt. Ltd. MCX: 46025 — SEBI Registration no.: INZ000038238
            <br />
            <strong>Registered Address:</strong> Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Near Pebble Bay Apartments,
            Ashwath Nagar, Sanjay Nagar, Bengaluru - 560094, Karnataka, India.
          </p>

          <p>
            For complaints related to securities broking, write to <a href="mailto:complaints@zerodha.com">complaints@zerodha.com</a>.  
            For DP complaints, write to <a href="mailto:dp@zerodha.com">dp@zerodha.com</a>.  
            Please read the Risk Disclosure Document as prescribed by SEBI | ICF.
          </p>

          <p>
            <strong>Procedure to file a complaint on SEBI SCORES:</strong> Register on SCORES portal. Mandatory details: Name, PAN, Address,
            Mobile Number, E-mail ID, and Nature of Complaint. Ensure the complaint is filed in the prescribed format.
          </p>

          <p>
            Investments in securities market are subject to market risks; read all related documents carefully before investing.
          </p>

          <p>
            “Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive
            information of your transactions directly from Exchange at the end of the day. Issued in the interest of investors.”
          </p>

          <p>
            KYC is a one-time exercise while dealing in securities markets — once KYC is done through a SEBI registered intermediary, you need
            not repeat the process with another intermediary.
          </p>

          <p>
            Dear Investor, if you are subscribing to an IPO, ensure you mention your correct bank account number and sign the IPO application
            form to authorize your bank to make payment in case of allotment. In case of non-allotment, the funds will remain in your bank
            account.
          </p>

          <p>
            Do not share your bank account details, trading account credentials, or any other sensitive information with anyone. Be cautious of
            unsolicited investment tips, and do not authorize anyone to trade on your behalf. If you find anyone claiming to be part of Zerodha
            and offering such services, please create a ticket <a href="#">here</a>.
          </p>
        </div>
      </div>
    </div>
        </div>
</div>
    );
}

export default Footer;