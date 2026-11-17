"use client";

import { liveChatConfig } from "./config";
import "./styles.css";

// The WBC Chat widget (loaded site-wide by <ChatWidget />) exposes
// window.WBCChat. Clicking Connect opens the chat; if the widget hasn't loaded
// yet we fall back to the configured page so the link always does something.
type WBCChatApi = {
  open?: (prefill?: string, options?: { autoSend?: boolean }) => void;
};

function ChatIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
    </svg>
  );
}

// Optional Google Ads conversion, fired when a visitor opens the chat. Shares
// the gtag loaded elsewhere on the site; a no-op when unconfigured.
function reportConversion(callback?: () => void) {
  const conversionId = liveChatConfig.gtagConversionId;
  const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void })
    .gtag;
  let fired = false;
  const run = () => {
    if (fired) return;
    fired = true;
    callback?.();
  };
  if (conversionId && typeof gtag === "function") {
    gtag("event", "conversion", {
      send_to: conversionId,
      event_callback: run,
    });
    // Fallback: don't trap the visitor if the callback never fires.
    if (callback) window.setTimeout(run, 1000);
  } else {
    run();
  }
}

export function ConnectButton({
  className = "ct-connect-button",
  label = "Connect",
  showIcon = true,
}: {
  className?: string;
  label?: string;
  showIcon?: boolean;
}) {
  return (
    <a
      className={className}
      href={liveChatConfig.fallbackHref}
      onClick={(e) => {
        const api = (window as unknown as { WBCChat?: WBCChatApi }).WBCChat;
        e.preventDefault();
        if (api?.open) {
          // Chat is available: open it in place, just log the conversion.
          reportConversion();
          api.open();
        } else {
          // Fall back to the configured page, logging the conversion first.
          const href =
            e.currentTarget.getAttribute("href") || liveChatConfig.fallbackHref;
          reportConversion(() => {
            window.location.href = href;
          });
        }
      }}
    >
      {showIcon ? <ChatIcon /> : null}
      {label}
    </a>
  );
}
