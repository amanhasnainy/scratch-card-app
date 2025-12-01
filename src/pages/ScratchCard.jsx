import React, { useState } from "react";
import MobileFrame from "../components/MobileFrame";
import ScratchCanvas from "../components/ScratchCanvas";

/* Mini confetti when you start scratching */
function MicroConfetti() {
  return (
    <div className="pointer-events-none absolute inset-0 z-40">
      {Array.from({ length: 10 }).map((_, i) => (
        <span
          key={i}
          className="absolute w-1.5 h-3 rounded-sm bg-yellow-400 animate-confetti"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${30 + Math.random() * 40}%`,
            transform: `rotate(${Math.random() * 360}deg)`,
            animationDelay: `${Math.random() * 0.2}s`,
          }}
        />
      ))}
    </div>
  );
}

/* Big reward confetti */
function Confetti() {
  return (
    <div className="pointer-events-none absolute inset-0 z-40">
      {Array.from({ length: 20 }).map((_, i) => (
        <span
          key={i}
          className="absolute w-2 h-4 rounded-sm bg-yellow-400 animate-confetti"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 70}%`,
            transform: `rotate(${Math.random() * 360}deg)`,
            animationDelay: `${Math.random() * 0.4}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function ScratchCard() {
  const [showReward, setShowReward] = useState(false);
  const [startScratch, setStartScratch] = useState(false);

  return (
    <MobileFrame>
      {/* TOP HEADER */}
      <div className="absolute top-0 w-full h-44 bg-green-600 rounded-b-[30px] shadow-xl z-0" />

      {/* HEADER TEXT */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 text-center z-10 text-white">
        <h1 className="text-3xl font-bold drop-shadow">Scratch & Win</h1>
        <p className="text-sm opacity-90 mt-1">Reveal today’s BigBasket offer 🎁</p>
      </div>

      {/* MAIN */}
      <div className="absolute inset-0 z-20 flex flex-col items-center pt-44">

        {/* PREMIUM CARD WRAPPER */}
        <div className="relative w-[320px]">

          {/* Floating Card */}
          {!showReward && (
            <div className="animate-floating">
              <div className="relative w-full bg-white rounded-3xl shadow-2xl p-6 overflow-hidden">

                {/* Inner glow */}
                <div className="absolute -inset-1 bg-green-100 rounded-3xl opacity-40 blur-xl"></div>

                {/* LIMITED OFFER TIMER BADGE */}
                <div className="absolute top-3 right-3 bg-yellow-400 text-xs font-bold px-3 py-1 rounded-full shadow">
                  ⏳ 25 mins left
                </div>

                {/* Reward tease */}
                <p className="text-center text-green-700 text-sm font-semibold">
                  ✨ Today’s reward is between <span className="font-bold">10%–40% OFF</span>
                </p>

                {/* Scratch title */}
                <h2 className="text-xl font-bold text-green-700 mt-3">Reveal Your Reward</h2>

                {/* SCRATCH AREA */}
                <div className="relative w-full mt-5 h-[170px] rounded-xl bg-gray-50 border border-gray-300 overflow-hidden flex flex-col items-center justify-center">

                  {/* Prize Under the Scratch */}
                  <div className="text-5xl mb-1">🎉</div>
                  <div className="text-3xl font-bold text-green-700">25% OFF</div>
                  <div className="mt-2 px-4 py-1 bg-green-100 rounded-md text-green-700 font-semibold text-sm">
                    CODE: BB25
                  </div>

                  {/* SHINE ANIMATION */}
                  {!startScratch && (
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <div className="shine-layer animate-shine"></div>
                    </div>
                  )}

                  {/* Scratch Layer */}
                  <ScratchCanvas
                    scratchColor="#D9D9D9"
                    onReveal={() => setShowReward(true)}
                  />
                </div>

                {/* Tap To Scratch Sticker */}
                {!startScratch && (
                  <div className="mt-4 mx-auto w-max bg-green-100 text-green-700 px-4 py-1 rounded-full text-xs font-semibold animate-pulse">
                    👉 Tap & Scratch
                  </div>
                )}

                {/* Trigger micro confetti & haptic */}
                {!startScratch && (
                  <button
                    className="absolute inset-0 opacity-0"
                    onPointerDown={() => {
                      setStartScratch(true);

                      // Vibrate for mobile users
                      if (navigator.vibrate) navigator.vibrate(30);
                    }}
                  />
                )}

                {/* Micro Confetti when scratching begins */}
                {startScratch && <MicroConfetti />}

                <button
                  className="mt-6 w-full py-3 bg-green-600 text-white rounded-xl font-semibold shadow-md"
                  onClick={() => setShowReward(true)}
                >
                  Reveal Now
                </button>
              </div>
            </div>
          )}

          {/* REWARD POPUP - PREMIUM VERSION */}
          {showReward && (
            <div className="relative w-full bg-white rounded-3xl p-8 shadow-2xl text-center animate-pop">

              <Confetti />

              <div className="text-7xl mb-3">🎉</div>
              <h2 className="text-3xl font-bold text-green-700">Congratulations!</h2>

              <p className="text-gray-600 text-sm mt-2">
                You've unlocked your exclusive BigBasket reward
              </p>

              <h1 className="text-5xl font-bold mt-4 text-green-700">25% OFF</h1>

              <div className="mt-4 bg-gray-200 py-3 px-6 rounded-xl font-mono text-3xl text-gray-800 tracking-wider">
                BB25
              </div>

              <button className="mt-6 w-full bg-green-600 text-white py-3 rounded-xl font-semibold">
                Apply Coupon
              </button>

              <button
                className="mt-3 w-full border border-green-600 text-green-700 py-2 rounded-xl font-semibold"
                onClick={() => setShowReward(false)}
              >
                Close
              </button>
            </div>
          )}

        </div>

        {/* BOTTOM INFO */}
        <div className="mt-10 text-white text-center w-full px-7">
          <h2 className="text-lg font-semibold">How It Works</h2>
          <p className="text-sm opacity-80 mt-1">
            Scratch daily and earn exclusive savings while your order is prepared.
          </p>

          <div className="flex justify-between mt-4 text-sm">
            <div className="flex flex-col items-center">
              <div className="text-2xl">⏳</div> Wait
            </div>
            <div className="flex flex-col items-center">
              <div className="text-2xl">🎁</div> Scratch
            </div>
            <div className="flex flex-col items-center">
              <div className="text-2xl">💸</div> Save
            </div>
          </div>
        </div>
      </div>

      {/* ANIMATIONS */}
      <style>{`
        @keyframes floating {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
          100% { transform: translateY(0px); }
        }
        .animate-floating {
          animation: floating 3s ease-in-out infinite;
        }
        @keyframes shine {
          0% { transform: translateX(-150%); }
          100% { transform: translateX(150%); }
        }
        .shine-layer {
          position: absolute;
          top: 0; left: 0;
          width: 60%;
          height: 100%;
          background: linear-gradient(120deg, transparent, rgba(255,255,255,0.7), transparent);
          transform: skewX(-20deg);
        }
        .animate-shine {
          animation: shine 2.5s ease-in-out infinite;
        }
      `}</style>
    </MobileFrame>
  );
}
