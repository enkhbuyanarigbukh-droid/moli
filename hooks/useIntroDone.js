"use client";

import { useEffect, useState } from "react";

export const INTRO_DONE_EVENT = "moli:intro-done";
export const INTRO_REPLAY_EVENT = "moli:intro-replay";

/** true after the opening title sequence has finished (or was skipped). */
export function useIntroDone() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const check = () => setDone(root.dataset.intro === "done");
    check();
    const onDone = () => setDone(true);
    const onReplay = () => setDone(false);
    window.addEventListener(INTRO_DONE_EVENT, onDone);
    window.addEventListener(INTRO_REPLAY_EVENT, onReplay);
    return () => {
      window.removeEventListener(INTRO_DONE_EVENT, onDone);
      window.removeEventListener(INTRO_REPLAY_EVENT, onReplay);
    };
  }, []);

  return done;
}
