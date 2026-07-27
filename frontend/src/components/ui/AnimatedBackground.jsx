export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none">
      {/* Base Dark Grid Pattern */}
      <div className="absolute inset-0 bg-[#040612] bg-[radial-gradient(#ffffff06_1px,transparent_1px)] [background-size:28px_28px]" />

      {/* Subtle Minimal Ambient Orbs */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-primary-600/[0.08] to-purple-600/[0.05] blur-[110px] transform-gpu" />
      <div className="absolute top-1/3 -right-40 w-[550px] h-[550px] rounded-full bg-gradient-to-bl from-purple-600/[0.08] to-blue-600/[0.05] blur-[120px] transform-gpu" />
      <div className="absolute -bottom-40 left-1/3 w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-blue-600/[0.05] to-indigo-600/[0.08] blur-[100px] transform-gpu" />
    </div>
  );
}
