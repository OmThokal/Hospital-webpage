import React from 'react'

const About = () => {
  return (
      <div className="container-fluid px-0">
      {/* Top Banner */}
      <div>
        <img src='/about.jpg' alt="Banner" className="img-fluid w-100" />
      </div>

      {/* Main About Content */}
      <div className="row p-4">
        <div className="col-md-7">
          <h1>About Us</h1>
          <p>
            Health care, or healthcare, is the improvement of health via the prevention, diagnosis, treatment,
            amelioration or cure of disease, illness, injury, and other physical and mental impairments in people.
            Health care is delivered by health professionals and allied health fields.
          </p>
          <p>
            Medicine, dentistry, pharmacy, midwifery, nursing, optometry, audiology, psychology, occupational therapy,
            physical therapy, athletic training, and other health professions all constitute health care. The term includes
            work done in providing primary care, secondary care, and tertiary care, as well as in public health.
          </p>
          <p>
            Access to healthcare may vary across countries, communities, and individuals, influenced by social and economic
            conditions as well as health policies. Providing health care services means "the timely use of personal health
            services to achieve the best possible health outcomes".
          </p>
          <p>
            Factors to consider include insurance coverage, transportation costs, ability to take time off work,
            health literacy, income, and communication barriers.
          </p>
        </div>
        <div className="col-md-5">
          <img
            src='/about.jpg'
            alt="About Us"
            className="img-fluid rounded shadow"
            style={{ height: '300px', objectFit: 'cover' }}
          />
        </div>
      </div>

      {/* Additional Info */}
      <div className="row px-4 pb-4">
        <div className="col">
          <p>
            Health systems are the organizations established to meet the health needs of targeted populations. According to the
            World Health Organization (WHO), a well-functioning healthcare system requires a financing mechanism, a well-trained
            and adequately paid workforce, reliable information, and well-maintained health facilities.
          </p>
          <p>
            An efficient healthcare system can contribute significantly to a country's economy, development, and well-being.
            For example, the worldwide eradication of smallpox in 1980—declared by the WHO—was the first disease eliminated
            by deliberate healthcare interventions.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About
