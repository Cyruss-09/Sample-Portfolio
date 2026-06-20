import { useEffect, useState, useRef } from "react";

export const LoadingScreen = ({ onComplete }) => {
  const [text, setText] = useState("");
  const fullText = "<Cyruss Sanchez/>";
  
  // Save onComplete to a ref so the interval can always read it 
  // without needing to restart the useEffect.
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    let index = 0; 
    
    const interval = setInterval(() => {
      // index + 1 ensures the substring actually captures the current character
      setText(fullText.substring(0, index + 1));
      index++;

      // Stop exactly when the full length is typed out
      if (index >= fullText.length) {
        clearInterval(interval);

        // Safe call to the ref version of onComplete
        setTimeout(() => {
          if (onCompleteRef.current) onCompleteRef.current();
        }, 1000);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []); // <-- Keep this empty so the typewriter effect only starts ONCE.

  return (
    <div className="fixed inset-0 bg-black text-gray-100 flex flex-col items-center justify-center">
      <div className="mb-4 text-4xl font-mono font-bold">
        {text}
        <span className="animate-blink ml-1">|</span>
      </div>

      <div className="w-[200px] h-[2px] bg-gray-800 relative overflow-hidden">
        <div className="w-[40%] h-full bg-blue-500 shadow-[0_0_15px_#3b82f6] animate-loading-bar"></div>
      </div>
    </div>
  );
};