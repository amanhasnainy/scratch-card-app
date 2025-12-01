export default function PhoneFrame({ children }) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-gray-100">
        <div className="w-[330px] h-[680px] bg-white rounded-[40px] border-[10px] border-black shadow-xl overflow-hidden relative">
          {children}
        </div>
      </div>
    );
  }
  