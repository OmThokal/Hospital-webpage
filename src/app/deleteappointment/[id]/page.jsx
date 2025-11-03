'use client'
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useRouter } from "next/navigation";

const DeleteAppointment = () => {
  const { id } = useParams();
  const [apt, setApt] = useState({});
  const router = useRouter();

  const fetchAppointment = async () => {
    const res = await axios.get(`http://localhost:8080/appointments/${id}`);
    setApt(res.data);
  };

  useEffect(() => {
    fetchAppointment();
  }, []);

  const deleteAppointment = async () => {
    await axios.delete(`http://localhost:8080/appointments/${id}`);
    alert("Appointment Deleted!");
    router.push("/appointmentdetails");
  };

  return (
    <div className="container mt-5">
      <div className="bg-warning p-4 rounded text-center shadow">
        <h3>Confirm Deletion</h3>
        <p><strong>Patient:</strong> {apt.patientName}</p>
        <p><strong>Department:</strong> {apt.department}</p>
        <button className="btn btn-danger me-3" onClick={deleteAppointment}>Yes</button>
        <Link href="/appointmentdetails" className="btn btn-primary">No</Link>
      </div>
    </div>
  );
};

export default DeleteAppointment;
