import { motion } from "framer-motion";

export default function Headline() {
const headline = "Dependable Care, Backed by Trusted Professionals.";
const words = headline.split(" "); // Splitting the sentence into words

return (
  <div>
    {words.map((word, index) => (
      <motion.p
        initial={{ filter: "blur(10px)", opacity: 0, y: 12 }}
        animate={{ filter: "blur(0)", opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 * index }}
        key={index}
        className="text-[2rem] md:text-[2.5rem] lg:text-5xl font-extrabold text-mainText inline-block mr-1.5"
      >
        {word}
      </motion.p>
    ))}
  </div>
);
}
