import { useEffect, useRef } from "react";

export function Lightbox({ image, close }) {
  const ref = useRef();
  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={close}
      onClick={() => ref.current.close()}
      aria-label={image.alt}
    >
      <button autoFocus>Close</button>
      <img src={image.src} alt={image.alt} />
    </dialog>
  );
}
