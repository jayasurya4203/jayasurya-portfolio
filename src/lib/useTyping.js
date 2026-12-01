import { useEffect, useRef, useState } from "react";

export function useTyping(words, { typeSpeed = 72, deleteSpeed = 38, hold = 1500 } = {}) {
  const [text, setText] = useState("");
  const state = useRef({ word: 0, char: 0, deleting: false });

  useEffect(() => {
    if (!words.length) return;
    let timer;

    const tick = () => {
      const current = state.current;
      const word = words[current.word % words.length];

      if (!current.deleting) {
        current.char += 1;
        setText(word.slice(0, current.char));
        if (current.char >= word.length) {
          current.deleting = true;
          timer = setTimeout(tick, hold);
          return;
        }
        timer = setTimeout(tick, typeSpeed);
      } else {
        current.char -= 1;
        setText(word.slice(0, current.char));
        if (current.char <= 0) {
          current.deleting = false;
          current.word += 1;
          timer = setTimeout(tick, 320);
          return;
        }
        timer = setTimeout(tick, deleteSpeed);
      }
    };

    timer = setTimeout(tick, 450);
    return () => clearTimeout(timer);
  }, [words, typeSpeed, deleteSpeed, hold]);

  return text;
}
