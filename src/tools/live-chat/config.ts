// Live Chat (WBC Chat) — per-church configuration.
// Shipped with Westview Baptist Church's values as a working example.

export const liveChatConfig = {
  // WBC Chat backend — leave as-is; set chatKey to THIS church's key.
  // Get a key: https://www.elijahdesent.com/website-chat-for-churches
  chatApi: "https://slackwebsitechat.vercel.app",
  chatKey: "",

  // Where the Connect button sends visitors if the chat widget hasn't loaded
  // yet (a contact page, plan-a-visit page, etc.).
  fallbackHref: "/visit-us",

  // Optional: a Google Ads conversion to fire when a visitor opens the chat
  // (format "AW-XXXXXXXXX/label"). Leave "" to skip conversion tracking.
  gtagConversionId: "",
};
