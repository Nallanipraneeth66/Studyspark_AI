export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none">
      {/* Base Grid Pattern */}
      <div className="absolute inset-0 bg-[#060919] bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:24px_24px]" />

      {/* Optimized Static Ambient Gradient Orbs */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-primary-600/15 to-purple-600/10 blur-[100px] transform-gpu" />
      <div className="absolute top-1/3 -right-40 w-[550px] h-[550px] rounded-full bg-gradient-to-bl from-purple-600/15 to-blue-600/10 blur-[110px] transform-gpu" />
      <div className="absolute -bottom-40 left-1/3 w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-blue-600/10 to-indigo-600/15 blur-[90px] transform-gpu" />
    </div>
  );
}
