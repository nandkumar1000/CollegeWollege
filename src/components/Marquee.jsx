import { FaTruck, FaTags, FaRocket } from "react-icons/fa";

export default function Marquee() {
  return (
    <div className="bg-yellow-400 py-3 overflow-hidden relative group">
      <div
        className="
          flex w-max items-center
          animate-marqueeRight
          group-hover:[animation-play-state:paused]
        "
      >
        {/* First Set */}
        <div className="flex items-center gap-2 mx-8 font-medium text-sm md:text-base">
          <FaTruck className="text-lg" />
          <span>Free Shipping</span>
        </div>

        <div className="flex items-center gap-2 mx-8 font-medium text-sm md:text-base">
          <FaTags className="text-lg" />
          <span>20% Discount on Best Sellers</span>
        </div>

        <div className="flex items-center gap-2 mx-8 font-medium text-sm md:text-base">
          <FaRocket className="text-lg" />
          <span>New Arrivals Every Week</span>
        </div>

        {/* Duplicate for smooth infinite loop */}
        <div className="flex items-center gap-2 mx-8 font-medium text-sm md:text-base">
          <FaTruck className="text-lg" />
          <span>Free Shipping</span>
        </div>

        <div className="flex items-center gap-2 mx-8 font-medium text-sm md:text-base">
          <FaTags className="text-lg" />
          <span>20% Discount on Best Sellers</span>
        </div>

        <div className="flex items-center gap-2 mx-8 font-medium text-sm md:text-base">
          <FaRocket className="text-lg" />
          <span>New Arrivals Every Week</span>
        </div>
      </div>
    </div>
  );
}