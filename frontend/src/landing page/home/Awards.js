import React from 'react';
function Awards() {
    return(
            <div className='container mb-5 p-5'>
            <div className='row'>
                <div className='col-6 p-5'>
                    <img src='media/images/largestBroker.svg'/>
                </div>
                <div className='col-6 p-5'>
                    <h1>Largest Stock Broker in India</h1>
                    <p>2+ million Zerodha clients contribute to over 15% of all volumes in India daily by trading and investing in :</p>
                    <div className='row'>
                        <div className='col-6 '>
                            <ul>
                        <li>
                             <p>Futures and Options</p>
                        </li>
                        <li>
                             <p>Commodity Derivatives</p>
                        </li>
                        <li>
                             <p>Frequency and Derivatives</p>
                        </li>
                    </ul>
                    </div>
                    <div className='col-6'>
                    <ul>
                        <li>
                             <p>Futures and Options</p>
                        </li>
                        <li>
                             <p>Commodity Derivatives</p>
                        </li>
                        <li>
                             <p>Frequency and Derivatives</p>
                        </li>
                    </ul>
                    </div>
                    </div>
                    <img src='media/images/pressLogos.png' style={{width:"80%"}}></img>
                </div>
            </div>
        </div>
    );
    
}

export default Awards;