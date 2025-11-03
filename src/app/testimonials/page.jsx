'use client';

import Image from "next/image";

const testimonials = [
  {
    name: "Anjala",
    date: "August, 2024",
    image: '/serv1.jpg',
    feedback: "My first visit to this hospital was very good. Admin staff is very cooperative.",
  },
  {
    name: "Lalitha Sravanthi",
    date: "May, 2024",
    image: '/serv2.jpg',
    feedback: "I have my child treated by a pediatric doctor. The experience was very good.",
  },
  {
    name: "Ravindra Kumar",
    date: "March, 2024",
    image: '/serv3.jpg',
    feedback:
      "Triton Hospital has very professional doctors and staff, excellent facilities, and is patient-friendly. We had a caesarean delivery there and are fully satisfied. 5 stars to this hospital.",
  },
  {
    name: "Abhishek Jain",
    date: "January, 2024",
    image: '/serv4.jpg',
    feedback:
      "My experience so far is really good. Experienced and professional staff. Located on the main road so transportation connectivity is also very good.",
  }
];

const Testimonials = () => {
  return (
    <div className="container py-5">
      <p className="text-center text-uppercase text-muted">What our patients say</p>
      <h1 className="text-center text-primary mb-5">The Word of Mouth</h1>

      <div className="row">
        {testimonials.map((t, index) => (
          <div className="col-md-6 col-lg-3 mb-4" key={index}>
            <div className="card h-100 shadow-sm text-center border-0">
              <div className="mx-auto mt-4 rounded-circle overflow-hidden" style={{ width: 100, height: 100, position: "relative" }}>
                <Image
                  src={t.image}
                  alt={t.name}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="card-body">
                <h5 className="card-title">{t.name}</h5>
                <h6 className="card-subtitle text-muted">{t.date}</h6>
                <p className="card-text mt-2">{t.feedback}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
