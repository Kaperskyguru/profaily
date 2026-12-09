"use client";
import { useRef, useState } from "react";
import { links } from "@/lib/links";

/** The demo video on YouTube (Solomon, 9 Dec 2026). */
const DEMO_ID = "WIstMNIGUQg";

/**
 * "Watch the full demo" over the middle of the hero recording. The recording keeps playing behind it; a tap opens the
 * demo in a player on the page. The YouTube player (the privacy-friendly youtube-nocookie address) is only
 * created once the player is open, so nothing from YouTube loads or sets a cookie before then, and closing it
 * removes the player, which stops the video.
 */
export function HeroDemo() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    dialog.current?.showModal();
  };
  const hide = () => dialog.current?.close();

  return (
    <>
      <button type="button" className="demo-btn" onClick={show} aria-haspopup="dialog">
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor" /></svg>
        Watch the full demo
      </button>
      <dialog
        ref={dialog}
        className="demo-dlg"
        aria-label="Profaily demo video"
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === dialog.current) hide(); }}
      >
        <div className="demo-box">
          <button type="button" className="demo-x" onClick={hide} aria-label="Close the demo">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
          <div className="demo-frame">
            {open && (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${DEMO_ID}?autoplay=1&rel=0&playsinline=1`}
                title="Profaily demo"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            )}
          </div>
          <div className="demo-cta">
            <a className="btn btn-primary" href={links.register}>Start your 14-day free trial</a>
          </div>
        </div>
      </dialog>
    </>
  );
}
