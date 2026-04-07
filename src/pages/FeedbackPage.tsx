import { useState } from "react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import SectionHeader from "@/components/common/SectionHeader";
import { Dices } from "lucide-react";

export default function FeedbackPage() {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [name, setName] = useState("");


  const handleRandomSuggestion = () => {
    if (isSpinning) return;

    setIsSpinning(true);

    setTimeout(() => {
      const random =
        suggestions[Math.floor(Math.random() * suggestions.length)];

      // append, not replace (important)
      setFeedback((prev) => (prev ? prev + ", " + random : random));

      setIsSpinning(false);
    }, 800); // spin duration
  };

  const suggestions = [
    "Doctor explained everything clearly",
    "Staff was polite and helpful",
    "Quick and smooth appointment process",
    "Clean and hygienic environment",
    "Minimal waiting time"
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!rating) {
      alert("Please select rating");
      return;
    }

    console.log({ rating, feedback });
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="py-12 md:py-20">
        <div className="container max-w-2xl">

          {!submitted ? (
            <>

              <SectionHeader label=" Patient Feedback" title="Share Your Experience" description=" Your feedback helps us improve our services." />

              {/* Card SAME style */}
              <form
                onSubmit={handleSubmit}
                className="rounded-xl border border-border bg-card p-6 sm:p-8 shadow-card space-y-6"
              >
                {/* Name */}
                <div>
                  <label className="label-text mb-2 block">
                    Patient Name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-border bg-background p-3 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* ⭐ Rating */}
                <div className="relative">
                  <label className="label-text mb-2 block">
                    Rating *
                  </label>

                  <div className="flex gap-2 text-3xl cursor-pointer">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <span
                        key={star}
                        onClick={() => setRating(star)}
                        className={`transition ${star <= rating
                          ? "text-yellow-400"
                          : "text-muted-foreground"
                          }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>

                {/* Feedback */}
                <div className="">
                  <label className="label-text mb-2 block">
                    Feedback
                  </label>

                  <textarea
                    rows={5}
                    className="w-full rounded-lg border border-border bg-background p-3 focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Tell us about your experience..."
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                  />

                  <div className="flex justify-between items-center">
                    <label className="label-text mb-2 block">
                      Need help? Try suggestion
                    </label>

                    <div className="flex items-center gap-4">

                      {/* 🎯 Spinning Disc */}


                      <div
                        onClick={handleRandomSuggestion}
                        className={`w-14 h-14 flex items-center justify-center rounded-full border border-border cursor-pointer 
      ${isSpinning ? "animate-spin" : ""} 
      hover:bg-muted transition`}
                      >
                        <Dices />
                      </div>

                    </div>
                  </div>

                </div>

                {/* Suggestions */}

                {/* Submit SAME button style */}
                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-2 rounded-lg hover:opacity-90 transition"
                >
                  Submit Feedback
                </button>

              </form>
            </>
          ) : (
            <div className="text-center py-20">
              <h2 className="heading-3 mb-3">
                Thank You!
              </h2>
              <p className="body-text text-muted-foreground">
                Your feedback has been submitted successfully.
              </p>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}