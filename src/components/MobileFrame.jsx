export default function MobileFrame({ children }) {
    return (
      <div className="w-full min-h-screen bg-[#f3f3f3] flex items-center justify-center p-4">
        
        {/* iPhone Outer Body (White Version) */}
        <div className="relative w-[380px] h-[780px] bg-white border-[14px] border-gray-300 rounded-[55px] shadow-[0_0_40px_rgba(0,0,0,0.3)] overflow-hidden">
  
          {/* Dynamic Island */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-44 h-8 bg-black rounded-b-3xl z-50"></div>
          
          {/* Inner Screen (white screen background) */}
          <div className="absolute inset-0 bg-white overflow-hidden">
            {children}
          </div>
  
        </div>
      </div>
    );
  }
  