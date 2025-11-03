'use client'
import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const UpdateAppointment = () => {
  const { id } = useParams();
  const router = useRouter();
  const [initialValues, setInitialValues] = useState({
    patientName: "",
    contact: "",
    department: "",
    date: ""
  });

  const today = new Date().toISOString().split("T")[0];

  const validationSchema = Yup.object({
    patientName: Yup.string().required("Patient name is required"),
    contact: Yup.string()
      .matches(/^[0-9]{10}$/, "Contact must be a 10-digit number")
      .required("Contact is required"),
    department: Yup.string().required("Please select a department"),
    date: Yup.date()
      .min(today, "Date must be today or in the future")
      .required("Date is required")
  });

  useEffect(() => {
    const fetchAppointment = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/appointments/${id}`);
        setInitialValues(res.data);
      } catch (error) {
        console.error("Failed to fetch appointment:", error);
      }
    };

    fetchAppointment();
  }, [id]);

  const handleUpdate = async (values) => {
    try {
      await axios.put(`http://localhost:8080/appointments/${id}`, values);
      alert("Appointment Updated!");
      router.push("/appointmentdetails");
    } catch (error) {
      console.error("Failed to update appointment:", error);
      alert("Error updating appointment.");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center">Update Appointment</h2>

      <Formik
        enableReinitialize
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleUpdate}
      >
        <Form className="border p-4 rounded bg-light shadow">
          <div className="mb-3">
            <label>Patient Name</label>
            <Field className="form-control" name="patientName" />
            <ErrorMessage name="patientName" component="small" className="text-danger" />
          </div>

          <div className="mb-3">
            <label>Contact</label>
            <Field className="form-control" name="contact" />
            <ErrorMessage name="contact" component="small" className="text-danger" />
          </div>

          <div className="mb-3">
            <label>Department</label>
            <Field as="select" className="form-control" name="department">
              <option value="">Select</option>
              <option value="Dentist">Dentist</option>
              <option value="Cardiologist">Cardiologist</option>
              <option value="Pediatrician">Pediatrician</option>
            </Field>
            <ErrorMessage name="department" component="small" className="text-danger" />
          </div>

          <div className="mb-3">
            <label>Date</label>
            <Field type="date" className="form-control" name="date" />
            <ErrorMessage name="date" component="small" className="text-danger" />
          </div>

          <button className="btn btn-warning" type="submit">Update</button>
        </Form>
      </Formik>
    </div>
  );
};

export default UpdateAppointment;
