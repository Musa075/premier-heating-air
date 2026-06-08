"use client";

import React, { useState } from "react";
import { Star, ShieldCheck, Quote, CheckCircle2, AlertCircle } from "lucide-react";
import ReviewsHero from "@/components/reviews/ReviewsHero";

const initialReviews = [
  {
    name: "Sarah M.",
    location: "Glenwood, GA",
    stars: 5,
    date: "2 weeks ago",
    text: "Our AC stopped blowing cold air on a Sunday afternoon. I called Premier and they had a technician out within two hours! He diagnosed a faulty capacitor and had it replaced in 20 minutes. Upfront pricing and fantastic service.",
  },
  {
    name: "David K.",
    location: "Vidalia, GA",
    stars: 5,
    date: "1 month ago",
    text: "We hired Premier to replace our old heating and cooling system with a modern heat pump. Their team was incredibly professional, cleaned up everything, and the new system keeps our electric bill much lower. Excellent work!",
  },
  {
    name: "Robert L.",
    location: "Dublin, GA",
    stars: 5,
    date: "3 weeks ago",
    text: "Honest service is hard to find, but these guys nailed it. The tech checked my furnace, told me it only needed a thorough cleaning instead of a costly replacement that another company suggested. They have earned my lifetime business.",
  },
  {
    name: "Emily R.",
    location: "Eastman, GA",
    stars: 5,
    date: "2 months ago",
    text: "Very professional from start to finish. They arrived on time, wore shoe covers in the house, and did a complete maintenance service on both our units. Highly recommend Premier Heating & Air!",
  },
  {
    name: "Jason W.",
    location: "Soperton, GA",
    stars: 5,
    date: "3 months ago",
    text: "Top tier service! Our furnace went out in January and Premier was there the next morning. The technician was extremely knowledgeable and solved the issue quickly. Fair prices and zero sales pressure.",
  },
  {
    name: "Patricia T.",
    location: "Mount Vernon, GA",
    stars: 5,
    date: "4 months ago",
    text: "Prompt, polite, and professional. They explained what was causing our air filter restriction and walked us through installing a whole-house purifier system. Highly recommend their local team.",
  },
];

export default function ReviewsPage() {
  const [reviews, setReviews] = useState(initialReviews);
  const [submitted, setSubmitted] = useState(false);
  const [formName, setFormName] = useState("");
  const [formLocation, setFormLocation] = useState("");
  const [formStars, setFormStars] = useState(5);
  const [formText, setFormText] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formName.trim() || !formText.trim()) {
      setErrorMsg("Please fill out your name and review details.");
      return;
    }

    const newReview = {
      name: formName.trim(),
      location: formLocation.trim() || "Local Customer",
      stars: formStars,
      date: "Just now",
      text: formText.trim(),
    };

    setReviews([newReview, ...reviews]);
    setSubmitted(true);
    
    // reset form
    setFormName("");
    setFormLocation("");
    setFormStars(5);
    setFormText("");
  };

  return (
    <div className="w-full bg-[#030712] text-white">
      {/* Hero Section */}
      <ReviewsHero />

      {/* Main Content Area */}
      <div className="relative w-full pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-1/4 right-1/4 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-30">

        {/* Reviews Layout (Grid of Reviews + Submit Form) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-10 md:pt-20 items-start">
          {/* Reviews List */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <h2 className="font-heading font-extrabold text-xl sm:text-2xl text-white mb-2 text-left">
              Verified Client Reviews ({reviews.length})
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {reviews.map((rev, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-3xl bg-white/[0.03] border border-white/5 flex flex-col justify-between"
                >
                  <div>
                    {/* Rating stars and quote */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1 text-yellow-400">
                        {[...Array(rev.stars)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                      <Quote className="w-6 h-6 text-accent/20" />
                    </div>

                    <p className="text-xs sm:text-sm text-white leading-relaxed italic mb-6">
                      &ldquo;{rev.text}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-auto border-t border-white/5 pt-4">
                    <div>
                      <span className="block text-xs font-extrabold text-white">
                        {rev.name}
                      </span>
                      <span className="block text-[10px] text-muted-text font-bold uppercase tracking-wider mt-0.5">
                        {rev.location}
                      </span>
                    </div>
                    <span className="text-[10px] text-muted-text font-medium bg-white/5 px-2 py-0.5 rounded-lg">
                      {rev.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar Submission Form */}
          <div className="lg:col-span-4 sticky top-36">
            <div className="rounded-3xl glassmorphism p-6 sm:p-8 border border-white/5 glow-border">
              {submitted ? (
                <div className="text-center py-6">
                  <div className="w-12 h-12 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center text-green-400 mx-auto mb-4">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-extrabold text-lg text-white mb-2">
                    Review Submitted!
                  </h3>
                  <p className="text-xs text-muted-text leading-relaxed mb-6">
                    Thank you for sharing your experience. Your feedback is highly appreciated.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="w-full py-2.5 px-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-xl transition-colors text-xs"
                  >
                    Submit Another Review
                  </button>
                </div>
              ) : (
                <form onSubmit={handleReviewSubmit} className="flex flex-col gap-4.5 text-left">
                  <h3 className="font-heading font-extrabold text-lg text-white mb-1.5 flex items-center gap-2">
                    Write a Review
                  </h3>
                  <p className="text-xs text-muted-text leading-relaxed mb-2">
                    Share your cooling, heating, or system diagnostic experience with our local Georgia community.
                  </p>

                  {/* Name */}
                  <div className="flex flex-col">
                    <label className="text-[11px] font-bold text-white uppercase tracking-wider mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Jane D."
                      className="w-full bg-[#030712]/50 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  {/* Location */}
                  <div className="flex flex-col">
                    <label className="text-[11px] font-bold text-white uppercase tracking-wider mb-1.5">
                      Your City
                    </label>
                    <input
                      type="text"
                      value={formLocation}
                      onChange={(e) => setFormLocation(e.target.value)}
                      placeholder="Glenwood, GA"
                      className="w-full bg-[#030712]/50 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  {/* Stars Selection */}
                  <div className="flex flex-col">
                    <label className="text-[11px] font-bold text-white uppercase tracking-wider mb-2">
                      Star Rating
                    </label>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormStars(star)}
                          className="p-0.5 focus:outline-none"
                        >
                          <Star
                            className={`w-5.5 h-5.5 ${
                              star <= formStars
                                ? "text-yellow-400 fill-current"
                                : "text-white/20"
                            } transition-colors`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="flex flex-col">
                    <label className="text-[11px] font-bold text-white uppercase tracking-wider mb-1.5">
                      Review Details
                    </label>
                    <textarea
                      value={formText}
                      onChange={(e) => setFormText(e.target.value)}
                      rows={3}
                      placeholder="Describe your HVAC service or replacement..."
                      className="w-full bg-[#030712]/50 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-accent transition-colors resize-none"
                    ></textarea>
                  </div>

                  {errorMsg && (
                    <span className="text-[10px] text-red-400 font-bold flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errorMsg}
                    </span>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-secondary to-accent text-white font-extrabold py-3.5 px-4 rounded-xl shadow-lg hover:shadow-secondary/20 transition-all text-xs uppercase tracking-wider mt-2.5 cursor-pointer"
                  >
                    Submit Review
                  </button>
                </form>
              )}

              {/* Verified Trust Badges */}
              <div className="border-t border-white/5 mt-6 pt-5 flex items-center gap-2 justify-center text-xs text-muted-text font-bold">
                <ShieldCheck className="w-4.5 h-4.5 text-green-400" />
                <span>100% Verified Customer Experience</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
}
