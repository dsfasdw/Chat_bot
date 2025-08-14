import {motion} from 'framer-motion'

const FloatingShape = ({color,size,top,left,delay,gradient}) => {
  return (
    <motion.div
      className={`absolute rounded-full ${gradient ? gradient : color} ${size} opacity-30 blur-2xl backdrop-blur-lg border border-white/20 shadow-[0_0_40px_10px_rgba(56,189,248,0.5)]`}
      style={{top,left}}
      animate={{
        y:["0%","100%","0%"],
        x:["0%","100%","0%"],
        rotate: [0,360]
      }}

     transition={{
        duration: 20,
        ease:"linear",
        repeat: Infinity,
        delay,
     }}
     aria-hidden='true'
    />
  );
};

export default FloatingShape