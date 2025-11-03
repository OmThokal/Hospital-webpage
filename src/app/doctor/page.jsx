'use client';

import Image from 'next/image';

const doctors = [
  {
    name: "Dr. Sussie Wolff",
    specialty: "Cardiologist",
    image: "/doc1.jpg"
  },
  {
    name: "Dr. Gabriela Becktt",
    specialty: "Neurologist",
    image: "/doc2.jpg"
  },
  {
    name: "Dr. George Button",
    specialty: "Orthopedic Surgeon",
    image: "/doc3.jpg"
  },
  {
    name: "Dr. Ashley Wilson",
    specialty: "Dermatologist",
    image: "/doc4.jpg"
  }
];

const Doctor = () => {
  return (
    <div className="container py-5">
      <h2 className="text-center text-primary mb-4">Our Doctors</h2>
      <p className="text-center mb-5">
        We have a team of experienced and specialized doctors across all departments.
      </p>

      <div className="row">
        {doctors.map((doctor) => (
          <div className="col-md-3 mb-4" key={doctor.name}>
            <div className="card h-100 text-center shadow-sm border-0">
              <div className="mx-auto mt-3 rounded-circle overflow-hidden" style={{ width: 150, height: 150, position: 'relative' }}>
                <Image
                  src={doctor.image}
                  alt={`Portrait of ${doctor.name}, ${doctor.specialty}`}
                  fill
                  style={{ objectFit: 'cover' }}
                />
              </div>
              <div className="card-body">
                <h5 className="card-title">{doctor.name}</h5>
                <p className="card-text text-muted">{doctor.specialty}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Doctor;
