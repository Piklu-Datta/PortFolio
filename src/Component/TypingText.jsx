import React, { useState, useEffect } from "react";

const TypingText = ({ words = [], speed = 2000 }) => {
  const [text, setText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < words.length) {
      const timer = setTimeout(() => {
        setText((prev) =>
          prev ? prev + " | " + words[currentIndex] : words[currentIndex]
        );
        setCurrentIndex((prev) => prev + 1);
      }, speed);

      return () => clearTimeout(timer);
    }
  }, [currentIndex, words, speed]);

  return (
    <span className="font-semibold text-yellow-300">
      {text}
      <span className="border-r-2 border-yellow-300 ml-1 animate-blink"></span>
    </span>
  );
};

export default TypingText;
