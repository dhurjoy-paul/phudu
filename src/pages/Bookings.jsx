import { CheckCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const Bookings = () => {
  const [appointments, setAppointments] = useState([]);

  const getPath = (x, y, width, height) => (
    `M${x},${y + height}
   C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3} ${x + width / 2}, ${y}
   C${x + width / 2},${y + height / 3} ${x + 2 * width / 3},${y + height} ${x + width}, ${y + height}
   Z`
  );
  const TriangleBar = (props) => {
    const { fill, x, y, width, height } = props;
    return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
  };

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(stored);
  }, []);

  const handleCancel = (reg_no, dr) => {
    const updated = appointments.filter(item => item.reg_no !== reg_no);
    localStorage.setItem("appointments", JSON.stringify(updated));
    setAppointments(updated);

    const ToastCancel = () => (
      <span className='text-lg text-mainText/60 font-extrabold font-manrope'> <span className="text-sky-600">{dr}&apos;s</span> appointment cancelled.</span>
    );

    toast.info(<ToastCancel />);
  };

  const chartData = appointments.map(item => ({
    name: item.name.split(" ").slice(0, 2).join(" "),
    fee: parseInt(item.fee)
  }));

  return (
    <section className="max-w-7xl mx-auto px-4 pt-10 pb-20">
      {appointments.length > 0 ? (
        <>
          {/* Chart Section */}
          <div className="bg-white rounded-2xl pt-12 pr-8 pb-6 pl-3 mb-25">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData} >
                <XAxis dataKey="name" />
                <YAxis />
                <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
                <Tooltip />
                <Bar dataKey="fee" shape={<TriangleBar />}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`}
                      fill={['#176AE5', '#F6A609', '#13C2C2', '#FF7D50', '#176AE5', '#F6A609', '#13C2C2', '#FF7D50', '#176AE5', '#F6A609', '#13C2C2', '#FF7D50'][index % 7]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Appointments Section */}
          <h2 className="text-3xl sm:text-4xl font-extrabold text-mainText text-center mb-4">My Today Appointments</h2>
          <p className="text-center text-mainText mb-8">
            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
          </p>

          <div className="space-y-6">
            {appointments.map((doctor) => (
              <div key={doctor.reg_no} className="bg-white p-8 rounded-2xl shadow flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 -mb-1 sm:mb-0 mx-2">
                  <div>
                    <h3 className="text-2xl font-bold text-mainText mb-1 text-center sm:text-left">{doctor.name}</h3>
                    <p className="text-lg font-medium text-mainText/60 text-center">{doctor.education}</p>
                  </div>
                  <p className="font-medium text-mainText/60 text-center">Appointment Fee: {doctor.fee} Taka + VAT</p>
                </div>

                <button onClick={() => handleCancel(doctor.reg_no, doctor.name)}
                  className="btn border border-red-500 text-red-500 hover:bg-red-100 transition-all rounded-full" >
                  Cancel Appointment
                </button>
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="text-center min-h-[39vh] flex flex-col justify-center items-center bg-white rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-mainText mb-4">You haven't booked any appointment yet!!</h2>
          <p className="text-mainText/70">Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>
          <Link to={'/#listDr'} className="text-lg font-bold btn py-6 px-10 rounded-full bg-brand text-white hover:bg-blue-600 transition-all mt-6 mb-4">
            Book an appointment
          </Link>
        </div>
      )}
    </section>
  );
};

export default Bookings;
