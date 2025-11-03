'use client'
import { useRouter } from "next/navigation";


const Success = () => {
  const router = useRouter();

  return (
    <div className="container py-5 text-center">
      <h2 className="text-success mb-4">Your Appointment Was Successful!</h2>

      <div className="d-flex justify-content-center gap-3">
        <button
          className="btn btn-primary"
           onClick={() => router.push("/appointmentdetails")}
        >
          View Appointments
        </button>
        
      </div>
    </div>
  );
};

export default Success;
