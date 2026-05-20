import { createElement } from "react";
import { site } from "../config/site";

/** Dialogflow Messenger — bootstrap script is in public/index.html */
export function ChatWidget() {
  const { intent, chatTitle, chatIcon, agentId, languageCode } = site.dialogflow;

  return createElement("df-messenger", {
    intent,
    "chat-title": chatTitle,
    "chat-icon": chatIcon,
    "agent-id": agentId,
    "language-code": languageCode,
  });
}
