const THREE = require("three");
global.window = { THREE: THREE };
global.THREE = THREE;
global.document = {};
try {
  const BIRDS = require("vanta/dist/vanta.birds.min.js");
  console.log("BIRDS loaded");
  try {
    BIRDS.default({ THREE: THREE, el: {} });
  } catch (err) {
    console.error("Vanta run error", err);
  }
} catch (e) {
  console.error(e);
}
