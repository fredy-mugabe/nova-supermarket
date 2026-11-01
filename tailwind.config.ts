import type { Config } from "tailwindcss";
export default {content:["./src/**/*.{ts,tsx}"],theme:{extend:{
colors:{brand:{DEFAULT:"#F26B0F",dark:"#C9540A"},peach:{DEFAULT:"#FFF3E8",deep:"#FFE2C8"},ink:{DEFAULT:"#3A2412",muted:"#8B7360"},night:"#24130A",cream:"#FFFAF5"},
fontFamily:{display:["var(--font-display)","sans-serif"],body:["var(--font-body)","sans-serif"]},
boxShadow:{soft:"0 10px 30px -12px rgba(242,107,15,.35)",card:"0 1px 2px rgba(58,36,18,.05), 0 14px 34px -14px rgba(58,36,18,.2)"}}},plugins:[]} satisfies Config;
