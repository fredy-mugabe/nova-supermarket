import Image from "next/image";

export default function HeroLogo() {
  const nova = "NOVA".split("");
  const sm = "SUPERMARKET".split("");
  return (
    <div className="mb-8 flex flex-col items-center md:items-start">
      <div className="relative w-60 md:w-80">
        <span className="logo-glow absolute inset-x-6 inset-y-6 rounded-full bg-[#ff6a13] blur-3xl" aria-hidden />
        <div className="cart-in relative">
          <div className="cart-bob">
            <Image src="/logo.png" alt="NOVA Supermarket logo" width={1000} height={673} priority className="h-auto w-full drop-shadow-[0_20px_30px_rgba(0,0,0,.5)]" />
          </div>
        </div>
        <span className="cart-shadow mx-auto -mt-2 block h-3 w-2/3 rounded-full bg-black/70 blur-md" aria-hidden />
        <span className="road mt-2 block w-full border-t-2 border-dashed border-[#ff6a13]/60" aria-hidden />
      </div>
      <p className="mt-5 font-display text-6xl font-extrabold leading-none tracking-tight text-white md:text-8xl" aria-label="NOVA">
        {nova.map((c, i) => (
          <span key={i} aria-hidden className="inline-block overflow-hidden align-bottom leading-[1.1]">
            <span className="letter" style={{ animationDelay: `${1.1 + i * 0.12}s` }}>{c}</span>
          </span>
        ))}
      </p>
      <p className="mt-1 flex items-center gap-3 font-display text-sm font-bold text-[#ff6a13] md:text-lg" aria-label="SUPERMARKET">
        <span className="logo-line h-px w-8 bg-[#ff6a13]/70 md:w-14" aria-hidden />
        <span aria-hidden className="tracking-[0.4em]">
          {sm.map((c, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom">
              <span className="letter" style={{ animationDelay: `${1.6 + i * 0.05}s` }}>{c}</span>
            </span>
          ))}
        </span>
      </p>
    </div>
  );
}
