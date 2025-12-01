import { useNavigate } from "react-router-dom";
import MobileFrame from "../components/MobileFrame";

export default function TrackOrder() {
  const navigate = useNavigate();

  return (
    <MobileFrame>
      <div className="w-full h-full bg-gray-50 flex flex-col items-center overflow-auto">

        {/* PAGE TITLE */}
        <div className="w-full px-5 pt-6 pb-2">
          <h1 className="text-2xl font-bold text-gray-800">Track Order</h1>
          <p className="text-sm text-gray-500 mt-1">
            Your delicious items are being prepared! 🍏
          </p>
        </div>

        {/* ILLUSTRATION CARD */}
        <div className="w-full px-4 mt-4">
          <div className="w-full h-[200px] bg-gradient-to-br from-green-400 to-green-200 rounded-2xl shadow-md relative flex items-center justify-center">
            
            {/* Delivery/Icon */}
            <div className="text-white text-xl font-semibold opacity-90">
              🚚 Your order is on the way!
            </div>

            {/* Decorative Circle */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-44 h-44 bg-white opacity-20 rounded-full"></div>
          </div>
        </div>

        {/* PROGRESS + TIME BOX */}
        <div className="flex flex-col items-center mt-10">
          {/* Timer */}
          <div className="w-28 h-28 rounded-full border-4 border-green-500 flex flex-col justify-center items-center text-gray-700 font-extrabold text-3xl shadow-md bg-white">
            5
            <span className="text-sm font-medium tracking-wide">mins left</span>
          </div>

          {/* Scratch CTA */}
          <button
            onClick={() => navigate("/scratch")}
            className="mt-5 px-7 py-3 bg-green-600 text-white rounded-full text-sm font-semibold shadow-lg hover:bg-green-700 transition active:scale-95"
          >
            🎁 Scratch & Win
          </button>
        </div>

        {/* ORDER STATUS */}
        <div className="p-5 mt-6 text-center text-gray-700 font-medium text-sm">
          Your order is currently being <span className="font-semibold">packed</span>.
          You can enjoy a reward while you wait!
        </div>

        {/* FOOTER MESSAGE */}
        <div className="text-center mt-4 mb-6 text-gray-400 text-xs px-6">
          Thank you for ordering with us! Stay tuned for updates 📦✨
        </div>

      </div>
    </MobileFrame>
  );
}
