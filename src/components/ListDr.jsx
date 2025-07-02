import { useEffect, useState } from 'react';
import Button from './ui/Button';
import DrCard from './ui/DrCard';

const ListDr = () => {
  const [doctors, setDoctors] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    fetch('/doctors.json')
      .then(res => res.json())
      .then(data => setDoctors(data));
  }, []);

  const visibleDoctors = showAll ? doctors : doctors.slice(0, 6);

  return (
    <section id='listDr' className='bg-mainBG'>
      <div className='max-w-7xl w-full mx-auto flex flex-col items-center py-20 px-4'>
        <h2 className='text-center text-[1.7rem] md:text-[2.1rem] xl:text-[2.5rem] font-extrabold text-mainText'>
          Our Best Doctors
        </h2>
        <p className='text-base text-center font-normal text-mainText mt-4 mb-8 max-w-3xl'>
          Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
        </p>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-6 lg:gap-10 mb-8 w-full'>
          {visibleDoctors.map((dr, i) => <DrCard key={i} dr={dr} />)}
        </div>
        {!showAll && (
          <Button onClick={() => setShowAll(true)} level="View All Doctors" />
        )}
      </div>
    </section>
  );
};

export default ListDr;
