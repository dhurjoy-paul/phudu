import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { toast } from "react-toastify";

const DoctorDetails = () => {
  const navigate = useNavigate();
  const { reg_no } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleBooking = () => {
    const existing = JSON.parse(localStorage.getItem("appointments")) || [];
    const alreadyBooked = existing.find(item => item.reg_no === doctor.reg_no);

    if (!alreadyBooked) {
      localStorage.setItem("appointments", JSON.stringify([...existing, doctor]));
      const ToastSuccess = () => (
        <span className='text-lg text-mainText/60 font-extrabold font-manrope'> <span className="text-green-600">{doctor.name}&apos;s</span> appointment booked.</span>
      );
      toast.success(<ToastSuccess />);

      navigate("/bookings");
    } else {
      const ToastFailed = () => (
        <span className='text-lg text-mainText/60 font-extrabold font-manrope'>You already booked <br /> <span className="text-sky-600">{doctor.name}</span> </span>
      );
      toast.info(<ToastFailed />);
    }
  };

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
      <section className="max-w-7xl mx-auto min-h-[52vh] flex justify-center items-center px-6 xl:px-0">
        <div className="w-full bg-white rounded-3xl min-h-fit p-8 space-y-4 text-center">
          <h4 className="text-2xl font-extrabold text-mainText text-center">No Doctor Found!!</h4>
          <hr className="border border-dashed border-mainText/15" />

          <div className="text-center mt-10 text-red-500 text-xl">
            No doctor found with <br />
            <span className="text-mainText/70 font-bold text-lg">
              Reg No: {reg_no}
            </span>
          </div>

          <Link to={'/#listDr'} className="text-lg font-bold btn py-6 px-10 rounded-full bg-brand text-white hover:bg-blue-600 transition-all mt-6 mb-4">
            View All Doctors
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-2xl max-w-7xl mx-auto px-4 xl:px-0 md:px-6 pt-10 pb-20">
      {/* Header */}
      <div className="bg-white text-center mb-10 p-12 px-10 md:px-12 rounded-3xl">
        <h2 className="text-3xl font-extrabold text-bodyText">Doctor’s Profile Details</h2>
        <p className="text-bodyText/70 font-medium max-w-4xl mx-auto mt-4">
          {doctor.description}
        </p>
      </div>

      {/* Doctor Card */}
      <div className="bg-white p-8 sm:p-14 md:p-8 lg:p-14 md:flex gap-14 md:gap-8 lg:gap-14 items-center rounded-3xl">
        {/* Doctor Image */}
        <div className="w-full md:w-[335px] shrink-0">
          <img src={doctor.image} alt={doctor.name} className="w-full h-[383px] object-cover rounded-xl" />
        </div>

        {/* Doctor Info */}
        <div className="flex-1 mt-6 md:mt-0 space-y-4">
          <h3 className="text-3xl font-extrabold text-mainText">{doctor.name}</h3>
          <p className="text-lg font-medium text-mainText/60 -mt-2">{doctor.education}</p>
          <p className="text-xl font-medium text-[#0F0F0F80] flex flex-col gap-1">
            Working at <br /> <span className="text-mainText font-bold">{doctor.working_at}</span>
          </p>
          <div className="space-y-2 my-6">
            <hr className="border border-dashed border-mainText/15" />
            <p className="text-mainText/70 font-medium text-lg flex gap-2 items-center">
              <span className="size-5 flex justify-center items-center text-sm font-bold aspect-square rounded-full border-2 ml-1">R</span>
              Reg No: {reg_no}
            </p>
            <hr className="border border-dashed border-mainText/15" />
          </div>
          <div className="flex flex-wrap items-center gap-4  mt-3">
            <span className="font-bold text-mainText">Availability</span>
            {doctor.working_days.map(day => (
              <span key={day} className="bg-yellow/10 text-yellow font-medium text-sm px-3 py-1 rounded-full">{day}</span>
            ))}
          </div>

          <p className="mt-2 font-manrope font-medium">
            <span className="font-extrabold text-bodyText">Consultation Fee: </span>
            <span className="text-brand font-bold"> ৳ {doctor.fee}</span>{" "}
            <span className="text-[#14141480]">(incl. VAT)</span>{" "}
            <Link href="#" className="text-brand">per consultation</Link>
          </p>
        </div>
      </div>

      {/* Booking Section */}
      <div className="bg-white rounded-3xl mt-8 p-8 space-y-4">
        <h4 className="text-2xl font-extrabold text-mainText text-center">Book an Appointment</h4>
        <hr className="border border-dashed border-mainText/15" />

        <div className="flex flex-wrap justify-between items-center gap-2">
          <p className="text-lg font-bold text-mainText ml-1">Availability</p>
          <span className="bg-green/10 text-green text-sm font-medium px-3 py-1 rounded-full mr-1">
            Doctor Available Today
          </span>
        </div>
        <hr className="border border-mainText/5" />

        <p className="flex items-center gap-3 w-fit bg-yellow/10 text-yellow font-medium font-manrope rounded-3xl md:rounded-full pl-4 pr-2 lg:pr-4 py-2">
          <span className="size-5 flex justify-center items-center text-sm font-bold aspect-square rounded-full border-2">!</span> Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.
        </p>


        <button onClick={handleBooking} className="text-xl font-bold btn py-6 rounded-full w-full bg-brand text-white hover:bg-blue-600 transition-all mt-6 mb-4"
        > Book Appointment Now </button>


      </div>
    </section>
  );
};

export default DoctorDetails;
