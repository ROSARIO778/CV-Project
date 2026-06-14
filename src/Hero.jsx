import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBolt } from "@fortawesome/free-solid-svg-icons";

export default function Hero() {
  return (
    <>
      {/* Hero */}
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <img
            src="cv-builder.png"
            alt="CV Builder"
            className="max-w-sm rounded-lg shadow-2xl"
          />

          <div>
            <h1 className="text-5xl font-bold">
           Build your CV. Find jobs. Apply smarter with your logical thinking.
            </h1>

            <p className="py-6 text-lg text-black/70">
              Build your CV with our easy-to-use CV builder.
              Create a professional CV in minutes and land
              your dream job. Our CV builder offers a variety
              of templates and customization options to help
              you stand out from the competition.
            </p>

            <button
            onClick={() =>
              document
                .getElementById("form")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn btn-outline btn-success rounded-full"
          >
            Mulai Sekarang
            <FontAwesomeIcon icon={faBolt} />
          </button>
          </div>
        </div>
      </div>
    </>
  );
}