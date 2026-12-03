import { writeFileSync } from "node:fs";

// The deploy branch owns Hosting settings; main carries only application source.
writeFileSync("firebase.json", `${JSON.stringify({
  hosting: {
    public: "frontend/out",
    ignore: [
      "firebase.json",
      "**/.*",
      "**/node_modules/**",
      "firebase-debug.log",
      "firebase-debug.*.log",
    ],
    cleanUrls: true,
  },
}, null, 2)}\n`);
