import React from "react";

const Hero = () => {
  return (
    <main className="w-full flex-1 flex flex-col lg:flex-row items-stretch justify-between gap-12 mt-10">
      {/* Left Content Column */}
      <div className="w-full lg:w-[32%] flex flex-col justify-between py-2">
        <div className="mt-4 lg:mt-8">
          <h1 className="text-4xl md:text-5xl font-bold leading-[1.15] tracking-tight text-neutral-900">
            Prospective
            <br />
            <span className="bg-neutral-100 px-2 py-0.5 rounded-xl inline-block -ml-2">
              customer
            </span>
            <br />
            segmentation
          </h1>

          <p className="mt-6 text-base md:text-lg text-neutral-600 leading-relaxed max-w-xs">
            Depending on customer satisfaction and access to banking products,
            potential target audience can be divided into three groups
          </p>
        </div>

        {/* Bottom-left Arrow Icon */}
        <div className="mt-10 lg:mt-0">
          <svg
            className="w-12 h-12 text-black"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </div>
      </div>

      {/* Right Cards Grid */}
      <div className="w-full lg:w-[68%] grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="relative h-125 lg:h-135 rounded-[28px] overflow-hidden bg-neutral-900">
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
            alt="Satisfied customer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/10" />

          <div className="relative z-10 h-full p-6 flex flex-col justify-between">
            <div className="w-10 h-10 rounded-full bg-white text-black font-semibold text-sm flex items-center justify-center">
              1
            </div>

            <div className="flex flex-col gap-6">
              <p className="text-white text-sm md:text-base font-medium leading-relaxed">
                Prime customers, that have access to bank credit and are
                satisfied with the current product
              </p>

              <div className="flex items-center w-full">
                <span className="bg-[#5165F6] text-white text-sm font-medium px-6 py-2.5 rounded-full">
                  Satisfied
                </span>
                <span className="w-5 h-3.5 bg-[#5165F6] -mx-1" />
                <div className="w-10 h-10 rounded-full bg-[#5165F6] text-white flex items-center justify-center shrink-0">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="relative h-125 lg:h-135 rounded-[28px] overflow-hidden bg-neutral-900">
          <img
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80"
            alt="Underserved customer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/10" />

          <div className="relative z-10 h-full p-6 flex flex-col justify-between">
            <div className="w-10 h-10 rounded-full bg-white text-black font-semibold text-sm flex items-center justify-center">
              2
            </div>

            <div className="flex flex-col gap-6">
              <p className="text-white text-sm md:text-base font-medium leading-relaxed">
                Prime customers, that have access to bank credit and are not
                satisfied with the current service
              </p>

              <div className="flex items-center w-full">
                <span className="bg-[#5165F6] text-white text-sm font-medium px-6 py-2.5 rounded-full">
                  Underserved
                </span>
                <span className="w-5 h-3.5 bg-[#5165F6] -mx-1" />
                <div className="w-10 h-10 rounded-full bg-[#5165F6] text-white flex items-center justify-center shrink-0">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="relative h-125 lg:h-135 rounded-[28px] overflow-hidden bg-neutral-900">
          <img
            src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80"
            alt="Underbanked customer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-black/10" />

          <div className="relative z-10 h-full p-6 flex flex-col justify-between">
            <div className="w-10 h-10 rounded-full bg-white text-black font-semibold text-sm flex items-center justify-center">
              3
            </div>

            <div className="flex flex-col gap-6">
              <p className="text-white text-sm md:text-base font-medium leading-relaxed">
                Customers from near-prime and sub-prime segments with no access
                to bank credit
              </p>

              <div className="flex items-center w-full">
                <span className="bg-[#C8FF61] text-black text-sm font-semibold px-6 py-2.5 rounded-full">
                  Underbanked
                </span>
                <span className="w-5 h-3.5 bg-[#C8FF61] -mx-1" />
                <div className="w-10 h-10 rounded-full bg-[#C8FF61] text-black flex items-center justify-center shrink-0">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Hero;