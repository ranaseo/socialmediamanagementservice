export const inputClass =
  "block w-full rounded-xl border border-night/20 bg-white px-3.5 py-2.5 text-base text-night placeholder:text-night/40 focus:border-night focus:outline-2 focus:outline-offset-0 focus:outline-lime-deep aria-invalid:border-red-600";

const button = "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-[0.95rem] font-medium transition-colors disabled:cursor-default disabled:opacity-50";

export const buttonClass = {
  primary: `${button} bg-night text-white enabled:hover:bg-black`,
  secondary: `${button} bg-white text-night ring-1 ring-inset ring-night/20 enabled:hover:ring-night`,
  danger: `${button} bg-white text-red-700 ring-1 ring-inset ring-red-700/40 enabled:hover:bg-red-50`,
  icon: "inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-night/70 hover:bg-night/[0.07] hover:text-night disabled:cursor-default disabled:opacity-25",
};
