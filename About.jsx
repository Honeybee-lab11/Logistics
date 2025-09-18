import React from 'react'

function About() {
  return (
    <div>
       
    <div className="blue">
      <div className="school">
        Home / About
        <div style={{ color: "#ffd700", fontSize: "29px" }}>
          About
        </div>
      </div>
      </div>

      {/* ---------------------- second phase -------------------- */}
        <br/>
      <div className="container my-5">
  <div className="row align-items-center">
    {/* Left Column (Text + Accordion) */}
    <div className="col-12 col-md-6">
      <div className="fan mb-3">
        <span style={{ textDecoration: "underline #FFD700" }}>We</span> Are Convertar
      </div>

      <div style={{ fontSize: "15px", color: "black" }} className="mb-4">
        Lorem ipsum dolor sit amet cons ectetur adipi scing elited hasellus id lectus quis
        duia euismod con placet ssa nec elit egestas efficitur Lorem ipsum dolor sit amet cons 
        ect etur adipi scing elited hasellus id lectus quis dui
      </div>

      {/* Accordion */}
      <div id="accordion">
        <div className="card">
          <div className="card-header">
            <a
              className="btn fw-bold w-100 text-start"
              data-bs-toggle="collapse"
              href="#collapseOne"
              style={{ fontSize: "20px" }}
            >
              Our History
            </a>
          </div>
          <div id="collapseOne" className="collapse show" data-bs-parent="#accordion">
            <div className="card-body">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <a
              className="collapsed btn fw-bold w-100 text-start"
              data-bs-toggle="collapse"
              href="#collapseTwo"
              style={{ fontSize: "20px" }}
            >
              Our Mission
            </a>
          </div>
          <div id="collapseTwo" className="collapse" data-bs-parent="#accordion">
            <div className="card-body">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <a
              className="collapsed btn fw-bold w-100 text-start"
              data-bs-toggle="collapse"
              href="#collapseThree"
              style={{ fontSize: "20px" }}
            >
              Our Vision
            </a>
          </div>
          <div id="collapseThree" className="collapse" data-bs-parent="#accordion">
            <div className="card-body">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Right Column (Image) */}
    <div className="col-12 col-md-6 text-center mt-3 mt-md-0">
  <img
    src="https://cdn.janusproai.org/image-J0H2bO96jf.jpg"
    alt="About Us"
    className="img-fluid"
    style={{ maxWidth: "80%", borderRadius: "10px" }}
  />
</div>

  </div>
</div>

{/* --------------- phase 3---------------------- */}





<br/>

<div className="container my-5">
  <div className="row text-center">

    <div className="col-6 col-md-3 mb-4">
      <img src="./service.png" style={{ width: "50px" }} alt="service" /><br/>
      <p style={{ color: "black" }}>
        Loren ipsum dolor sitamet adipiscing elit sed do eiusmod ameth
      </p>
    </div>

    <div className="col-6 col-md-3 mb-4">
      <img src="./ledger.png" style={{ width: "50px" }} alt="ledger" /><br/>
      <p style={{ color: "black" }}>
        Loren ipsum dolor sitamet adipiscing elit sed do eiusmod ameth
      </p>
    </div>

    <div className="col-6 col-md-3 mb-4">
      <img src="./Save.png" style={{ width: "50px" }} alt="save" /><br/>
      <p style={{ color: "black" }}>
        Loren ipsum dolor sitamet adipiscing elit sed do eiusmod ameth
      </p>
    </div>

    <div className="col-6 col-md-3 mb-4">
      <img src="./ledger.png" style={{ width: "50px" }} alt="ledger" /><br/>
      <p style={{ color: "black" }}>
        Loren ipsum dolor sitamet adipiscing elit sed do eiusmod ameth
      </p>
    </div>

  </div>
</div>


{/* ------------------ 4 th phase   --------------------- */}


      
<div className="text-center mb-4 love">
    Meet the <span style={{textDecoration:"underline #FFD700"}}>Team</span>
  </div>

  <div className="container mt-5">
      <div className="row g-4 justify-content-center">
        {/* Card 1 */}
        <div className="col-12 col-md-4 d-flex justify-content-center">
          <div className="card team-card">
            <img
              className="card-img-top"
              src="https://cdn.janusproai.org/image-p3Mxlo4ICo.jpg"
              alt="John Doe"
            />
            <div className="card-body text-center">
              <h4 className="card-title">John Doe</h4>
              <p className="card-text">Director</p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-12 col-md-4 d-flex justify-content-center">
          <div className="card team-card">
            <img
              className="card-img-top"
              src="https://cdn.janusproai.org/image-6ZmSpj2bty.jpg"
              alt="Adam Slander"
            />
            <div className="card-body text-center">
              <h4 className="card-title">Adam Slander</h4>
              <p className="card-text">Founder</p>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-12 col-md-4 d-flex justify-content-center">
          <div className="card team-card">
            <img
              className="card-img-top"
              src="https://cdn.janusproai.org/image-tBSf53GRhl.jpg"
              alt="Jessica Lawrence"
            />
            <div className="card-body text-center">
              <h4 className="card-title">Jessica Lawrence</h4>
              <p className="card-text">HR</p>
            </div>
          </div>
        </div>
      </div>
    </div>




    </div>
  )
}

export default About
