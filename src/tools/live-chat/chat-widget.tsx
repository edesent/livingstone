import Script from "next/script";
import { liveChatConfig } from "./config";

// Loads the WBC Chat bubble site-wide. Drop into the root layout, just before
// </body>:
//   <ChatWidget />
// The widget exposes window.WBCChat, which the ConnectButton uses to open the
// chat from anywhere on the site.
export function ChatWidget() {
  return (
    <Script
      src={`${liveChatConfig.chatApi}/widget/wbc-chat.js`}
      data-api={liveChatConfig.chatApi}
      data-key={liveChatConfig.chatKey}
      strategy="afterInteractive"
    />
  );
}
