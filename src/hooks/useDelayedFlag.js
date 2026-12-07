
import { useEffect, useState } from "react";

export default function useDelayedFlag(isLoading, delay = 200) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShow(isLoading);
    }, isLoading ? delay : 0);

    return () => clearTimeout(timeout);
  }, [isLoading, delay]);

  return show;
}
