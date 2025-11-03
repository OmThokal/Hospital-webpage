'use client';

import axios from "axios";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

const AppointmentDetails = () => {
  const [appointments, setAppointments] = useState([]);
  const pathname = usePathname(); // Used to re-trigger fetch on route changes

  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:8080/appointments");
      setAppointments(res.data);
    } catch (error) {
      console.error("Error fetching appointments:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [pathname]); // Re-fetch data if route changes (optional)

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">All Appointments</h2>
      <table className="table table-bordered table-hover shadow">
        <thead className="table-dark">
          <tr>
            <th>SR.NO</th>
            <th>ID</th>
            <th>Patient</th>
            <th>Contact</th>
            <th>Department</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((apt, index) => (
            <tr key={apt.id}>
              <td>{index + 1}</td>
              <td>{apt.id}</td>
              <td>{apt.patientName}</td>
              <td>{apt.contact}</td>
              <td>{apt.department}</td>
              <td>{apt.date}</td>
              <td>
                <Link
                  href={`/updateappointment/${apt.id}`}
                  className="btn btn-success btn-sm me-2"
                >
                  Edit
                </Link>
                <Link
                  href={`/deleteappointment/${apt.id}`}
                  className="btn btn-danger btn-sm"
                >
                  Delete
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AppointmentDetails;
