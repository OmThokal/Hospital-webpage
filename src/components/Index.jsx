import React from 'react'

const Index = () => {
  return (
      <div className="container-fluid p-0">
   
      <img src='/banner.jpg' alt="Hospital Banner" className="img-fluid w-100" />

      <div className="row py-5 px-4 text-center">
        <div className="col-md-12">
          <h1>About Us</h1>
          <p>
            Health care is the improvement of health via prevention, diagnosis, treatment, or cure of disease.
            Delivered by professionals like doctors, nurses, and specialists, it includes services in dentistry,
            pharmacy, midwifery, optometry, therapy, and more.
            Access can vary due to social, economic, and policy factors, impacting outcomes and service quality.
          </p>
        </div>
       
      </div>

  
      <div className="px-4">
        <h2 className="text-center text-primary mb-4">Our Services</h2>
        <div className="row text-center">
         <div className="col-md-3 mb-4 card-hover">
  <img src='/serv1.jpg' alt="Dental Services" className="img-fluid rounded" />
  <h5 className="mt-2">DENTIST</h5>
  <p>Teeth care and hygiene by a skilled dental team.</p>
</div>

           <div className="col-md-3 mb-4 card-hover">
            <img src='/serv2.jpg' alt="Heart Specialist Services" className="img-fluid rounded" />
            <h5 className="mt-2">CARDIOLOGIST</h5>
            <p>Heart care, rhythm issues, and circulatory system treatment.</p>
          </div>
             <div className="col-md-3 mb-4 card-hover">
            <img src='/serv3.jpg' alt="Spinal Alignment Services" className="img-fluid rounded" />
            <h5 className="mt-2">CHIROPRACTOR</h5>
            <p>Spinal alignment and musculoskeletal relief.</p>
          </div>
            <div className="col-md-3 mb-4 card-hover">
            <img src='/serv4.jpg' alt="Child Health Care Services" className="img-fluid rounded" />
            <h5 className="mt-2">PEDIATRICIAN</h5>
            <p>Health care for children from birth through young adulthood.</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-5">
        <h2 className="text-center text-primary mb-4">Our Doctors</h2>
        <div className="row text-center">
            <div className="col-md-3 mb-4 card-hover">
            <img src='doc1.jpg' alt="Dr. Sussie Wolff - Dentist" className="img-fluid rounded" />
            <h5 className="mt-2">Sussie Wolff</h5>
            <p>Dentist - Ensures healthy teeth and smile.</p>
          </div>
            <div className="col-md-3 mb-4 card-hover">
            <img src='doc2.jpg' alt="Dr. Gabriela Becktt - Cardiologist" className="img-fluid rounded" />
            <h5 className="mt-2">Gabriela Becktt</h5>
            <p>Cardiologist - Specializing in heart and blood vessels.</p>
          </div>
        <div className="col-md-3 mb-4 card-hover">
            <img src='doc3.jpg' alt="Dr. George Button - Chiropractor" className="img-fluid rounded" />
            <h5 className="mt-2">George Button</h5>
            <p>Chiropractor - Treats spinal and joint issues.</p>
          </div>
             <div className="col-md-3 mb-4 card-hover">
            <img src='doc4.jpg' alt="Dr. Ashley Wilson - Pediatrician" className="img-fluid rounded" />
            <h5 className="mt-2">Ashley Wilson</h5>
            <p>Pediatrician - Caring for children and adolescents.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Index
