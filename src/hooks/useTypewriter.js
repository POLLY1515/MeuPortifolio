import { useEffect, useState } from "react";

// Digita letra por letra, segura o texto, some, espera e volta com a próxima palavra.
export default function useTypewriter(words, typeMs = 110, holdMs = 1800, hiddenMs = 4000) {
  const [text, setText] = useState("");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

    (async () => {
      let i = 0;
      while (!cancelled) {
        const word = words[i % words.length];
        setVisible(true);
        for (let c = 1; c <= word.length; c++) {
          if (cancelled) return;
          setText(word.slice(0, c));
          await sleep(typeMs);
        }
        await sleep(holdMs);
        if (cancelled) return;
        setVisible(false);        // fade out
        await sleep(700);
        setText("");
        await sleep(hiddenMs);    // fica um tempo sem aparecer
        i++;
      }
    })();

    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { text, visible };
}