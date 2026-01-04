const techLogos = [
  { name: "JS", path: "/images/js.png" }, // اگر در پوشه logos هستند
  { name: "Nextjs", path: "/images/nextjs.png" },
  { name: "React", path: "/images/react.png" },
  { name: "Redux", path: "/images/redux.png" },
  { name: "Tailwind", path: "/images/tailwind.png" },
  { name: "Ts", path: "/images/ts.png" },
];

export default function Logos() {
  return (
    <section className="container-limiter mb-10">
      <p className="text-center">Works with your technologies</p>
      <div className="flex flex-wrap justify-evenly gap-10  items-center mt-10">
        {techLogos.map((logo) => (
          <img
            src={logo.path}
            alt={logo.name}
            className="hover:scale-125 transition-all grayscale hover:grayscale-0 duration-300 cursor-pointer"
          />
        ))}
      </div>
    </section>
  );
}
