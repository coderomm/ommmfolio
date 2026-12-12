export interface SimpleBuild {
  id: string;
  title: string;
  url: string;
}

export const EARLY_BUILDS: SimpleBuild[] = [
  { id: "trek-and-travels", title: "Trek & Travels", url: "https://trek-tavels.omsharma.tech/" },
  { id: "mr-hotel", title: "MR Hotel", url: "https://mrhotel.omsharma.tech/" },
  { id: "oms-artroom", title: "Om's Art Room", url: "https://oms-artroom.omsharma.tech/" },
  { id: "stationery-store", title: "Stationery Store", url: "https://stationary.omsharma.tech/" },
  { id: "lic-agent-ajmer", title: "LIC Agent (Ajmer)", url: "https://lic.omsharma.tech/" },
  { id: "bikaji-clone", title: "Bikaji Clone", url: "https://bikaji.omsharma.tech/" },
  { id: "saffron-restaurant", title: "Saffron Restaurant", url: "https://saffron.omsharma.tech/" },
  { id: "elite-shoppy", title: "Elite Shoppy", url: "https://elite-shopy.omsharma.tech/" },
];

export const SMALL_BUILDS: SimpleBuild[] = [
  {
    id: "neon-clash-rps",
    title: "Rock Paper Scissors",
    url: "https://stone-paper-scissor-play.vercel.app/",
  },
  { id: "taskflow", title: "TaskFlow", url: "https://tasky-flowly.vercel.app/" },
  { id: "prakriti-pulse", title: "Prakriti Pulse", url: "https://prakriti-pulse.vercel.app/" },
  { id: "globe-times", title: "GlobeTimes", url: "https://globe-times.vercel.app/" },
  { id: "temp-money", title: "Temp Money", url: "https://temp-money.vercel.app/" },
  { id: "send-anonymous-mail", title: "Send Anonymous Mail", url: "https://send-anonymous-mail.vercel.app/" },
  { id: "rejuvome", title: "Rejuvome", url: "https://rejuvome.vercel.app/" },
];
