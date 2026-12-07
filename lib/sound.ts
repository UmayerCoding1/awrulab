import { play } from "cuelume";

export type Sound =
  | "tap"        // button, link click
  | "type"       // input e lekha
  | "select"     // dropdown, menu, tab, radio
  | "toggle"     // switch, checkbox, like, bookmark
  | "open"       // modal, drawer, menu open
  | "close"      // close, dismiss, delete confirm
  | "navigate"   // page/route change, carousel
  | "success"    // save, payment, copy hoye gele
  | "warning"    // kaj hoyeche, kintu kheyal kora dorkar
  | "error"      // fail, validation error
  | "loading"    // upload, export er moto slow kaj shuru
  | "ready"      // result toiri, new message
  | "attention"  // user er response dorkar, reminder
  | "count";     // number animate hole

export const playSound = (name: Sound = "tap") => {
  play(name);
};