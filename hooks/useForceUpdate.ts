import { useState } from "react";

export function useForceUpdate() {
  const [_, setValue] = useState<number>(0); // integer state
  return () => setValue((value) => value + 1); // update state to force render
}
