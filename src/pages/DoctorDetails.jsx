import { useEffect, useState } from "react";
import { useParams } from "react-router";

const DoctorDetails = () => {
  const { reg_no } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/doctors.json")
      .then(res => res.json())
      .then(data => {
        const found = data.find(doc => doc.reg_no === reg_no);
        setDoctor(found || null);
        setLoading(false);
      });
  }, [reg_no]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  if (!doctor) {
    return (
      <div className="text-center mt-10 text-red-500 text-xl">
        No doctor found with registration: <span className="font-mono">{reg_no}</span>
      </div>
    );
  }

  return (
    <section className=" rounded-2xl max-w-7xl mx-auto px-4 md:px-6 py-10">
      {/* Header */}
      <div className="bg-white text-center mb-10 p-12 px-10 md:px-12 rounded-3xl">
        <h2 className="text-3xl font-extrabold text-bodyText">Doctor’s Profile Details</h2>
        <p className="text-bodyText/70 font-medium max-w-4xl mx-auto mt-4">
          Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor amet ut. Suscipit sed est fermentum magna. Quis vitae tempus facilisis turpis imperdiet mattis donec dignissim volutpat.
        </p>
      </div>

      {/* Doctor Card */}
      <div className="bg-white p-8 md:flex gap-6 items-center rounded-3xl">
        {/* Doctor Image */}
        <div className="w-full md:w-[335px] shrink-0">
          <img src={doctor.image} alt={doctor.name} className="w-full h-[383px] object-cover rounded-xl" />
        </div>

        {/* Doctor Info */}
        <div className="flex-1 mt-6 md:mt-0 space-y-2">
          <h3 className="text-2xl font-semibold text-[var(--color-mainText)]">{doctor.name}</h3>
          <p className="text-sm text-gray-600">{doctor.education}</p>
          <p className="text-sm text-gray-700">
            Working at <span className="font-semibold">{doctor.working_at}</span>
          </p>
          <p className="text-sm text-gray-500">Reg No: {doctor.reg_no}</p>

          <div className="flex flex-wrap items-center gap-2 mt-3">
            <span className="font-semibold text-sm text-[var(--color-mainText)]">Availability</span>
            {doctor.working_days.map(day => (
              <span key={day} className="bg-gray-200 text-xs px-3 py-1 rounded-full">{day}</span>
            ))}
          </div>

          <p className="mt-2 text-sm">
            <span className="font-semibold">Consultation Fee:</span>{" "}
            <span className="text-[var(--color-brand)] font-semibold">৳ {doctor.fee}</span>{" "}
            <span className="text-xs text-gray-500">(incl. VAT)</span>{" "}
            <a href="#" className="text-[var(--color-brand)] underline text-xs">Per consultation</a>
          </p>
        </div>
      </div>

      {/* Booking Section */}
      <div className="bg-[#f8f8f8] mt-8 p-6 rounded-xl space-y-4">
        <h4 className="text-xl font-semibold text-[var(--color-mainText)]">Book an Appointment</h4>

        <div className="flex flex-wrap justify-between items-center gap-2">
          <p className="text-sm font-medium text-gray-700">Availability</p>
          <span className="bg-[var(--color-green)] text-white text-xs px-3 py-1 rounded-full">
            Doctor Available Today
          </span>
        </div>

        <p className="bg-[var(--color-warning)] text-white text-xs rounded-lg p-2">
          ⚠️ Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.
        </p>

        <button className="btn bg-[var(--color-brand)] text-white w-full hover:bg-blue-600 transition-all">
          Book Appointment Now
        </button>
      </div>
    </section>
  );
};

export default DoctorDetails;
