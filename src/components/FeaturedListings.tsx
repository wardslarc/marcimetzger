import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const FeaturedListings: React.FC = () => {
  return (
    <div className="w-full py-16 px-4 md:px-8 bg-black">
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Need A Real Estate Agent? Let's Find Your Home!
        </h2>
        <p className="text-gray-300 mb-6">
          Click The Button Below for Available Real Estate in Pahrump & Las Vegas
        </p>
        <Button
          size="lg"
          onClick={() => {
            window.location.href = "/listings";
          }}
          className="bg-transparent border border-white text-white hover:bg-white hover:text-black transition-all duration-300"
        >
          Current Listings <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default FeaturedListings;