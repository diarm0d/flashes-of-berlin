import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Tattoo-inspired background elements */}
      <div className="absolute inset-0 opacity-10">
        {/* Geometric patterns */}
        <div className="absolute top-20 left-10 w-32 h-32 border border-white/20 rotate-45"></div>
        <div className="absolute top-40 right-20 w-24 h-24 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-32 left-20 w-40 h-40 border border-white/20 rotate-12"></div>
        <div className="absolute bottom-20 right-10 w-28 h-28 border border-white/20 rounded-full"></div>

        {/* Line art elements */}
        <svg
          className="absolute top-1/4 left-1/4 w-64 h-64 opacity-20"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M100 20 L180 100 L100 180 L20 100 Z"
            stroke="white"
            strokeWidth="1"
            fill="none"
          />
          <circle
            cx="100"
            cy="100"
            r="30"
            stroke="white"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M70 70 L130 130 M130 70 L70 130"
            stroke="white"
            strokeWidth="1"
          />
        </svg>

        <svg
          className="absolute bottom-1/4 right-1/4 w-48 h-48 opacity-20"
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M100 10 L190 100 L100 190 L10 100 Z"
            stroke="white"
            strokeWidth="1"
            fill="none"
          />
          <path
            d="M100 40 L160 100 L100 160 L40 100 Z"
            stroke="white"
            strokeWidth="1"
            fill="none"
          />
          <circle
            cx="100"
            cy="100"
            r="15"
            stroke="white"
            strokeWidth="1"
            fill="none"
          />
        </svg>

        {/* Dotwork pattern */}
        <div className="absolute top-1/2 left-10 flex flex-col space-y-2">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex space-x-2">
              {[...Array(3)].map((_, j) => (
                <div key={j} className="w-1 h-1 bg-white/30 rounded-full"></div>
              ))}
            </div>
          ))}
        </div>

        <div className="absolute top-1/3 right-16 flex flex-col space-y-2">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex space-x-2">
              {[...Array(4)].map((_, j) => (
                <div key={j} className="w-1 h-1 bg-white/30 rounded-full"></div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8">
        <div className="text-center space-y-8 max-w-2xl">
          <h1 className="text-6xl md:text-8xl font-bold tracking-wider mb-12">
            FLASHES OF BERLIN
          </h1>

          <div className="flex space-y-6">
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full max-w-sm mx-auto h-14 border-2 mr-2 border-white bg-transparent text-white font-semibold text-lg tracking-wide hover:bg-white hover:text-black transition-all duration-300 uppercase"
            >
              <Link
                href="https://typeform.com/placeholder-form-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book Session
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full max-w-sm mx-auto h-14 border-2 border-white bg-transparent text-white font-semibold text-lg tracking-wide hover:bg-white hover:text-black transition-all duration-300 uppercase"
            >
              <Link
                href="https://typeform.com/placeholder-form-2"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Info
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
