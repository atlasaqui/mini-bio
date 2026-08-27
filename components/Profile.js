import Image from "next/image";
import MiniBio from "./MiniBio";

export default function Profile() {
  return (
    <div className="relative w-full max-w-xs overflow-hidden rounded-md border border-ink/10 bg-white/70 p-9 shadow-[0_1px_2px_rgba(36,36,31,0.04)]">
      {/* assinatura: barra dupla vermelho -> verde */}
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-[3px]"
        style={{
          backgroundColor: "#D6362E",
        }}
      />

      <div className="flex flex-col items-center text-center">
        {/* Foto */}
        <div className="relative h-24 w-24 overflow-hidden rounded-full ring-2 ring-blue-500 ring-offset-4 ring-offset-white/70">
          <Image
            src="/avatar.jpg"
            alt="Victor Monteiro"
            fill
            className="object-cover"
          />
        </div>

        {/* Nome */}
        <h1 className="mt-6 font-display text-[17px] font-medium tracking-tight text-ink">
          Victor Monteiro
        </h1>
        <span className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
          UI/UX Designer &amp; Dev
        </span>

        {/* Mini bio */}
        <MiniBio text="Oi sou Victor, designer e desenvolvedor." />
      </div>
    </div>
  );
}
