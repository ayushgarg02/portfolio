import Image from "next/image";

export default function ProfileImage({ className = "" }: { className?: string }) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div className="relative rounded-full p-1 transition-transform hover:scale-105">
        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-sky-400 via-violet-400 to-pink-400 blur opacity-70" />

        <div className="relative overflow-hidden rounded-full bg-white/3 p-1 shadow-md">
          <Image
            src="/Profile.png"
            alt="Ayush Garg"
            width={224}
            height={224}
            className="rounded-full object-cover"
            priority
          />
          <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-white/10" />
        </div>
      </div>

      <span className="pointer-events-none absolute -bottom-3 hidden rounded-full bg-white/5 px-3 py-1 text-xs text-slate-200 sm:block">
        Ayush Garg — Full Stack Developer 
      </span>
    </div>
  );
}
