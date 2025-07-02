import { Link } from "react-router";

const DrCard = ({ dr }) => {
  const { image, name, education, title, experience, reg_no, fee, working_days, working_at } = dr;
  return (
    <div className="bg-white flex flex-col gap-8 p-8 rounded-2xl">
      {/* <div className="avatar aspect-video  rounded-2xl">
        <div className="mask w-full">
          <img className='rounded-2xl' src={image} />
        </div>
      </div> */}
      <img src={image} className="w-full h-48 object-cover rounded-lg" />
      <div className="flex flex-col gap-3 w-full">
        <div className="flex gap-2 text-sm font-medium ">
          <span className="bg-green/10 text-success rounded-2xl px-2 py-1">Available</span>
          <span className="bg-brand/10 text-brand rounded-2xl px-2 py-1">{experience}+ Years Experience</span>
        </div>
        <h1 className="text-2xl font-extrabold text-mainText mt-1">{name}</h1>
        <p className="text-[#0F0F0F99] font-medium text-lg -mt-1">{education}</p>
        <hr className="border border-dashed border-mainText/15" />
        <p className="text-[#0F0F0FB3] font-medium text-lg flex gap-2 items-center">
          <span className="size-5 flex justify-center items-center text-sm font-bold aspect-square rounded-full border-2">R</span>
          Reg No: {reg_no}</p>
      </div>
      <Link to={`/doctor/${reg_no}`}>
        <button className="text-xl font-bold text-brand border border-brand hover:text-white hover:bg-brand transition-all px-5 py-3 rounded-full w-full">View Details</button>
      </Link>
    </div>
  )
}

export default DrCard
