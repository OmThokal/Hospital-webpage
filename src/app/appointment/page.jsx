'use client';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const Appointment = () => {
  const router = useRouter();

  const formik = useFormik({
    initialValues: {
      patientName: '',
      contact: '',
      department: '',
      date: '',
    },
    validationSchema: Yup.object({
      patientName: Yup.string().required('Name is required'),
      contact: Yup.string()
        .matches(/^[6789]{1}[0-9]{9}$/, 'Invalid contact number')
        .required('Contact is required'),
      department: Yup.string().required('Department is required'),
      date: Yup.date().required('Date is required'),
    }),
    onSubmit: async (values, { resetForm }) => {
      try {
        await axios.post('http://localhost:8080/appointments', values);
        alert('Appointment Booked!');
        resetForm();
        router.push('/success');
      } catch (error) {
        console.error('Error booking appointment:', error);
        alert('Failed to book appointment.');
      }
    },
  });

  return (
    <div className="container my-5">
      <h2 className="text-center text-primary mb-4">Book an Appointment</h2>
      <div className="row justify-content-center">
        <div className="col-md-8">
          <form
            onSubmit={formik.handleSubmit}
            className="p-4 border rounded shadow bg-white"
          >
            {/* Patient Name */}
            <div className="mb-3">
              <label className="form-label">Patient Name</label>
              <input
                type="text"
                name="patientName"
                className={`form-control ${
                  formik.touched.patientName && formik.errors.patientName ? 'is-invalid' : ''
                }`}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.patientName}
              />
              {formik.touched.patientName && formik.errors.patientName && (
                <div className="invalid-feedback">{formik.errors.patientName}</div>
              )}
            </div>

            {/* Contact */}
            <div className="mb-3">
              <label className="form-label">Contact</label>
              <input
                type="text"
                name="contact"
                className={`form-control ${
                  formik.touched.contact && formik.errors.contact ? 'is-invalid' : ''
                }`}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.contact}
              />
              {formik.touched.contact && formik.errors.contact && (
                <div className="invalid-feedback">{formik.errors.contact}</div>
              )}
            </div>

            {/* Department */}
            <div className="mb-3">
              <label className="form-label">Department</label>
              <select
                name="department"
                className={`form-select ${
                  formik.touched.department && formik.errors.department ? 'is-invalid' : ''
                }`}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.department}
              >
                <option value="">Select</option>
                <option value="Dentist">Dentist</option>
                <option value="Cardiologist">Cardiologist</option>
                <option value="Pediatrician">Pediatrician</option>
              </select>
              {formik.touched.department && formik.errors.department && (
                <div className="invalid-feedback">{formik.errors.department}</div>
              )}
            </div>

            {/* Date */}
            <div className="mb-3">
              <label className="form-label">Appointment Date</label>
              <input
                type="date"
                name="date"
                className={`form-control ${
                  formik.touched.date && formik.errors.date ? 'is-invalid' : ''
                }`}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.date}
              />
              {formik.touched.date && formik.errors.date && (
                <div className="invalid-feedback">{formik.errors.date}</div>
              )}
            </div>

            {/* Submit */}
            <div className="text-end">
              <button type="submit" className="btn btn-success">
                Book Appointment
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Appointment;
