import React, { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  Star,
  MapPin,
  Calendar,
  Shield,
  MessageSquare,
  Heart,
  Share2,
  ChevronLeft,
  ChevronRight,
  User,
  Clock,
  CheckCircle,
  Award,
} from "lucide-react";
import { Card } from "../ui/Card";
import { Button } from "../ui/Button";

// Mock owner data for demonstration
const mockOwners = {
  "644e3d1e2c4a6343f0f4a8b3": {
    id: "644e3d1e2c4a6343f0f4a8b3",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    avatar:
      "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150",
    rating: 4.9,
    reviews: 127,
    verified: true,
    joined_date: "2022-03-15",
    response_rate: 98,
    response_time: "within 1 hour",
    bio: "Professional designer and Apple enthusiast. I love sharing my tech with the creative community!",
  },
};

export const ProductDetail = ({ product, onBack }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedDates, setSelectedDates] = useState({ start: "", end: "" });
  const [isFavorited, setIsFavorited] = useState(false);
  const sliderRef = useRef();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const owner = mockOwners[product.owner] || {};

  // Keyboard navigation for slider
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "ArrowRight") nextImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentImageIndex]);

  // Swipe gestures for mobile
  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    let startX = 0;
    let endX = 0;
    const onTouchStart = (e) => {
      startX = e.touches[0].clientX;
    };
    const onTouchMove = (e) => {
      endX = e.touches[0].clientX;
    };
    const onTouchEnd = () => {
      if (startX - endX > 50) nextImage();
      if (endX - startX > 50) prevImage();
    };
    slider.addEventListener("touchstart", onTouchStart);
    slider.addEventListener("touchmove", onTouchMove);
    slider.addEventListener("touchend", onTouchEnd);
    return () => {
      slider.removeEventListener("touchstart", onTouchStart);
      slider.removeEventListener("touchmove", onTouchMove);
      slider.removeEventListener("touchend", onTouchEnd);
    };
  }, [currentImageIndex]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") prevImage();
      if (e.key === "ArrowRight") nextImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, currentImageIndex]);

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };
  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };

  const calculateDays = () => {
    if (!selectedDates.start || !selectedDates.end) return 0;
    const start = new Date(selectedDates.start);
    const end = new Date(selectedDates.end);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };
  const totalPrice = calculateDays() * product.price;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="w-full max-w-[95%] mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-24">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-400 hover:text-emerald-400 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Browse</span>
        </button>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left: Images, Info, Owner (3/4) */}
          <div className="lg:col-span-3 space-y-8">
            {/* Image Gallery */}
            <Card className="p-0 overflow-hidden">
              <div
                className="relative"
                ref={sliderRef}
                aria-label="Product image gallery"
                tabIndex={0}
              >
                <div
                  className="aspect-video bg-gray-800 rounded-xl overflow-hidden flex items-center justify-center cursor-pointer"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Open image in full screen"
                  tabIndex={0}
                >
                  <img
                    src={product.images[currentImageIndex]}
                    alt={product.title}
                    className="w-full h-full object-cover max-h-[500px]"
                  />
                  {/* Image Navigation */}
                  {product.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-2 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-all duration-300"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-2 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-all duration-300"
                        aria-label="Next image"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}
                  {/* Image Indicators */}
                  {product.images.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                      {product.images.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            index === currentImageIndex
                              ? "bg-emerald-400 w-6"
                              : "bg-white/50 hover:bg-white/80"
                          }`}
                          aria-label={`Go to image ${index + 1}`}
                        />
                      ))}
                    </div>
                  )}
                  {/* Action Buttons */}
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <button
                      onClick={() => setIsFavorited(!isFavorited)}
                      className={`w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center transition-all duration-300 ${
                        isFavorited
                          ? "bg-red-400/20 text-red-400 border border-red-400/30"
                          : "bg-black/60 text-white hover:bg-black/80"
                      }`}
                      aria-label={isFavorited ? "Unfavorite" : "Favorite"}
                    >
                      <Heart
                        className={`w-5 h-5 ${
                          isFavorited ? "fill-current" : ""
                        }`}
                      />
                    </button>
                    <button
                      className="w-10 h-10 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-all duration-300"
                      aria-label="Share"
                    >
                      <Share2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                {/* Thumbnail Strip */}
                {product.images.length > 1 && (
                  <div className="flex space-x-2 mt-4 px-4 pb-4 overflow-x-auto">
                    {product.images.map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-20 h-16 flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                          index === currentImageIndex
                            ? "border-emerald-400"
                            : "border-white/20 hover:border-white/40"
                        }`}
                        aria-label={`Go to image ${index + 1}`}
                      >
                        <img
                          src={img}
                          alt={`${product.title} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </Card>

            {/* Product Information */}
            <Card className="p-6">
              <div className="space-y-6">
                {/* Header */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-emerald-400 font-medium capitalize">
                      {product.category}
                    </span>
                    <div className="flex items-center space-x-1 text-yellow-400">
                      <Star className="w-5 h-5 fill-current" />
                      <span className="text-white font-bold">
                        {product.rating}
                      </span>
                      <span className="text-gray-400">
                        ({product.reviews} reviews)
                      </span>
                    </div>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                    {product.title}
                  </h1>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 text-gray-400">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-4 h-4" />
                      <span>{product.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>Available: {product.availability}</span>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-3">
                    Description
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                    {product.description}
                  </p>
                </div>

                {/* Features */}
                {product.features && product.features.length > 0 && (
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-3">
                      Features & Specifications
                    </h3>
                    <ul className="list-disc list-inside text-gray-300 space-y-1 ml-2">
                      {product.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Rules */}
                {product.rules && product.rules.length > 0 && (
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-3">
                      Rental Rules
                    </h3>
                    <ul className="list-disc list-inside text-gray-300 space-y-1 ml-2">
                      {product.rules.map((rule, idx) => (
                        <li key={idx}>{rule}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Card>

            {/* Owner Information */}
            <Card className="p-6">
              <h3 className="text-lg sm:text-xl font-bold text-white mb-4">
                Owner Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <img
                    src={owner.avatar}
                    alt={owner.name}
                    className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover border-2 border-emerald-400/30"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <h4 className="text-white font-bold text-sm sm:text-base">
                        {owner.name}
                      </h4>
                      {owner.verified && (
                        <CheckCircle className="w-5 h-5 text-emerald-400" />
                      )}
                    </div>
                    <div className="flex items-center space-x-1 text-yellow-400 mb-1">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-white">{owner.rating}</span>
                      <span className="text-gray-400 text-sm">
                        ({owner.reviews} reviews)
                      </span>
                    </div>
                    <p className="text-gray-400 text-sm">
                      Member since{" "}
                      {owner.joined_date
                        ? new Date(owner.joined_date).getFullYear()
                        : "-"}
                    </p>
                  </div>
                </div>
                {owner.bio && (
                  <div className="text-gray-300 text-sm italic">
                    {owner.bio}
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div className="text-center">
                    <div className="text-emerald-400 font-bold text-base sm:text-lg">
                      {owner.response_rate}%
                    </div>
                    <div className="text-gray-400 text-sm">Response Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-emerald-400 font-bold text-base sm:text-lg">
                      {owner.response_time}
                    </div>
                    <div className="text-gray-400 text-sm">Response Time</div>
                  </div>
                </div>
                <Button variant="secondary" className="w-full">
                  <MessageSquare className="w-4 h-4" />
                  Contact Owner
                </Button>
              </div>
            </Card>
          </div>

          {/* Right: Order Form (1/4) */}
          <div className="lg:col-span-1 space-y-8">
            <Card className="p-6 sticky top-28">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg sm:text-xl font-bold text-white">
                    Book This Item
                  </h3>
                  <div className="text-right">
                    <div className="text-xl sm:text-2xl font-bold text-emerald-400">
                      ${product.price}
                    </div>
                    <div className="text-gray-400 text-sm">
                      per {product.priceUnit}
                    </div>
                  </div>
                </div>

                {/* Date Selection */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-white font-medium mb-2">
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={selectedDates.start}
                      onChange={(e) =>
                        setSelectedDates((prev) => ({
                          ...prev,
                          start: e.target.value,
                        }))
                      }
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400"
                      min={new Date().toISOString().split("T")[0]}
                    />
                  </div>
                  <div>
                    <label className="block text-white font-medium mb-2">
                      End Date
                    </label>
                    <input
                      type="date"
                      value={selectedDates.end}
                      onChange={(e) =>
                        setSelectedDates((prev) => ({
                          ...prev,
                          end: e.target.value,
                        }))
                      }
                      className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400"
                      min={
                        selectedDates.start ||
                        new Date().toISOString().split("T")[0]
                      }
                    />
                  </div>
                </div>

                {/* Price Breakdown */}
                {calculateDays() > 0 && (
                  <div className="space-y-2 pt-4 border-t border-white/10">
                    <div className="flex justify-between text-gray-300 text-sm sm:text-base">
                      <span>
                        ${product.price} × {calculateDays()} {product.priceUnit}
                      </span>
                      <span>${totalPrice}</span>
                    </div>
                    <div className="flex justify-between text-gray-300 text-sm sm:text-base">
                      <span>Service fee</span>
                      <span>${Math.round(totalPrice * 0.1)}</span>
                    </div>
                    <div className="flex justify-between text-white font-bold text-base sm:text-lg pt-2 border-t border-white/10">
                      <span>Total</span>
                      <span>${totalPrice + Math.round(totalPrice * 0.1)}</span>
                    </div>
                  </div>
                )}

                <Button
                  variant="primary"
                  className="w-full"
                  disabled={
                    !selectedDates.start ||
                    !selectedDates.end ||
                    product.availability !== "Now"
                  }
                >
                  {product.availability === "Now"
                    ? "Book Now"
                    : "Currently Unavailable"}
                </Button>

                <div className="flex items-center justify-center space-x-2 text-gray-400 text-sm">
                  <Shield className="w-4 h-4" />
                  <span>Protected by RentSmart guarantee</span>
                </div>
              </div>
            </Card>

            {/* Safety & Trust */}
            <Card className="p-6">
              <h3 className="text-base sm:text-lg font-bold text-white mb-4">
                Safety & Trust
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Shield className="w-5 h-5 text-emerald-400" />
                  <span className="text-gray-300 text-sm sm:text-base">
                    Verified owner identity
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Award className="w-5 h-5 text-emerald-400" />
                  <span className="text-gray-300 text-sm sm:text-base">
                    Equipment quality guaranteed
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-emerald-400" />
                  <span className="text-gray-300 text-sm sm:text-base">
                    24/7 customer support
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
        {/* Lightbox Modal */}
        {lightboxOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 animate-fadeIn"
            aria-modal="true"
            role="dialog"
          >
            <button
              className="absolute top-4 right-4 text-white text-2xl bg-black/60 rounded-full p-2 hover:bg-black/80 transition"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full screen image"
            >
              &times;
            </button>
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-2xl bg-black/60 rounded-full p-2 hover:bg-black/80 transition"
              onClick={prevImage}
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <img
              src={product.images[currentImageIndex]}
              alt={product.title}
              className="max-h-[80vh] max-w-[90vw] rounded-xl shadow-2xl"
            />
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-2xl bg-black/60 rounded-full p-2 hover:bg-black/80 transition"
              onClick={nextImage}
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
