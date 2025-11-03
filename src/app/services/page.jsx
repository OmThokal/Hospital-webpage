import React from 'react';
import { FaAmbulance, FaMicroscope, FaUserMd, FaHeartbeat, FaProcedures } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      title: '24x7 Emergency Care',
      icon: <FaAmbulance size={30} className="text-danger mb-3" />,
      description: 'Quick and effective emergency response team available at all times.'
    },
    {
      title: 'Diagnostic Services',
      icon: <FaMicroscope size={30} className="text-success mb-3" />,
      description: 'Advanced diagnostic tools for accurate and timely results.'
    },
    {
      title: 'General & Specialized Surgery',
      icon: <FaUserMd size={30} className="text-primary mb-3" />,
      description: 'Experienced surgeons using modern surgical techniques.'
    },
    {
      title: 'Physiotherapy',
      icon: <FaHeartbeat size={30} className="text-info mb-3" />,
      description: 'Rehabilitation programs tailored for faster recovery.'
    },
    {
      title: 'ICU & Recovery',
      icon: <FaProcedures size={30} className="text-warning mb-3" />,
      description: 'Well-equipped ICU units and dedicated recovery rooms.'
    }
  ];

  return (
    <div className="container py-5">
      <h2 className="text-center text-primary mb-5">Our Services</h2>
      <div className="row">
        {services.map((service, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card h-100 text-center shadow-sm border-0">
              <div className="card-body">
                {service.icon}
                <h5 className="card-title">{service.title}</h5>
                <p className="card-text">{service.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
