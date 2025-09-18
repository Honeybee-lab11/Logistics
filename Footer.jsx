import React from 'react'
function Footer() {
  return (
    <div className='Footer'>
       <div className='me'>
        
     
       <div className="container-fluid mt-4" >
      <div className="row text-white text-center justify-content-evenly">

        {/* Column 1 */}
        <div className="col-12 col-md-6 col-lg-3 d-flex align-items-center mb-3">
          <img
            src="/home.png"
            alt="Home"
            style={{ width: "56px", marginRight: "10px" }}
          />
          <div>
            <div style={{ fontWeight: "bold", fontSize:"19px" }}>COVERTER</div>
            <span style={{ fontSize: "15px" }}>SHIPPING COMPANY</span>
          </div>
        </div>

        {/* Column 2 */}
        <div className="col-12 col-md-6 col-lg-3 d-flex align-items-center mb-3">
          <img
            src="./map.png"
            alt="Map"
            style={{ width: "50px", marginRight: "10px"  }}
          />
          <div>
            <div style={{fontSize:"17px"}}>Address : company name </div>
            <span style={{ fontWeight: "bold" , fontSize:"19px" }}>California, USA</span>
          </div>
        </div>

        {/* Column 3 */}
        <div className="col-12 col-md-6 col-lg-3 d-flex align-items-center mb-3">
          <img
            src="./Phone.png"
            alt="Phone"
            style={{ width: "47px", marginRight: "10px" }}
          />
          <div>
          <div style={{fontSize:"17px"}}> Toll Free Number</div> 
            <span style={{ fontWeight: "bold" , fontSize:"19px"}}>0 (245) 378-6748M</span>
          </div>
        </div>

        {/* Column 4 */}
        <div className="col-12 col-md-6 col-lg-3 d-flex align-items-center mb-3">
          <img
            src="./clock.png"
            alt="Clock"
            style={{ width: "50px", marginRight: "10px" }}
          />
          <div>
           <div style={{fontSize:"17px"}}> Opening Hours</div> 
            <span style={{ fontWeight: "bold" , fontSize:"19px" }}>Mon - Fri 9am - 6 pm</span>
          </div>
        </div>

      </div>
    </div>


        </div><br/>
        <hr/>
        


        <div className="footer text-white py-5">
  <div className="container-fluid">
    <div className="row g-4 justify-content-between">

     
      <div className="col-12 col-sm-6 col-md-3">
        <div className="d-flex align-items-start justify-content-between">
          <div>
            <div className="fw-bold" style={{ fontSize: "20px" }}>About Us</div>
            <p className="mt-2">
              Loren ipsum dolor cons ectetur adipi as 
              scing elit sed do eiusmod tema atp aor 
              incididunt know you labore et dolo rate
              always ready to welcome you.
            </p>
          </div>
        </div>
      </div>

      <div className="col-12 col-sm-6 col-md-3">
  <div className="fw-bold" style={{ fontSize: "20px" }}>Helpful Link</div>
  <ul className="list-unstyled mt-2">
    <li><a href="#" className="text-decoration-none text-white link-hover">Why choose us</a></li><hr />
    <li><a href="#" className="text-decoration-none text-white link-hover">Our service</a></li><hr />
    <li><a href="#" className="text-decoration-none text-white link-hover">About us</a></li><hr />
  </ul>
</div>

<div className="col-12 col-sm-6 col-md-3">
  <div className="fw-bold" style={{ fontSize: "20px" }}>Latest post</div>
  <ul className="list-unstyled mt-2">
    <li><a href="#" className="text-decoration-none text-white link-hover">Loren ipsum dolor consectetur elitdo</a></li><hr />
    <li><a href="#" className="text-decoration-none text-white link-hover">Loren ipsum dolor consectetur elitdo</a></li><hr />
    <li><a href="#" className="text-decoration-none text-white link-hover">Loren ipsum dolor consectetur elitdo</a></li><hr />
  </ul>
</div>


     
      <div className="col-12 col-sm-6 col-md-3">
        <div className="fw-bold" style={{ fontSize: "20px" }}>Subcribe now</div>
        <p className="mt-2">
          Loren ipsum dolor cons ectetur adipi as scing elit sed do eiusmod tema atp aor
         <br/><br/> <input placeholder="Enter Your Email"  className="form-control custom-btn"/>

        </p>
      </div>

    </div>
  </div>
</div>

<hr/>


<div className="d-flex flex-column flex-md-row justify-content-between align-items-center py-3 px-4 ">

  <div>@2017 Convertar - Transport HTML Template From Zcompany.</div>

  <div className="d-flex gap-3 mt-2 mt-md-0">
    <a href="#" target="_blank" rel="noopener noreferrer">
      <img src="https://cdn-icons-png.flaticon.com/128/15047/15047435.png" style={{ width: "32px" }} alt="Icon 1"/>
    </a>
    <a href="#" target="_blank" rel="noopener noreferrer">
      <img src="https://cdn-icons-png.flaticon.com/128/3955/3955024.png" style={{ width: "32px" }} alt="Icon 2"/>
    </a>
    <a href="#" target="_blank" rel="noopener noreferrer">
      <img src="https://cdn-icons-png.flaticon.com/128/3670/3670151.png" style={{ width: "32px" }} alt="Icon 3"/>
    </a>
  </div>
</div>

    </div>
    
  )
}

export default Footer
