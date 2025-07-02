// sections/DoctorsSection.jsx
import DoctorCard from "../components/DoctorCard";

const doctors = [
  {
    image: "https://i.postimg.cc/kMyhJ0WW/doctor1.png",
    name: "Dr. Noor Uddin Tareq",
    education: "MBBS, MD (Cardiology)",
    title: "Heart Specialist",
    experience: "15",
    reg_no: "BD-2005-1234",
    fee: "800",
    working_days: ["Saturday", "Monday", "Wednesday"],
    working_at: "Chattogram Medical College Hospital",
  },
  // Repeat or map with more doctor objects...
];

const DoctorsSection = () => {
  return (
    <section className="bg-[var(--color-mainBG)] py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[var(--color-mainText)]">
            Our Best Doctors
          </h2>
          <p className="text-sm text-gray-600 mt-2 max-w-2xl mx-auto">
            Our platform connects you with verified, experienced doctors across
            various specialties — all at your convenience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {doctors.map((doctor, idx) => (
            <DoctorCard key={idx} doctor={doctor} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DoctorsSection;
