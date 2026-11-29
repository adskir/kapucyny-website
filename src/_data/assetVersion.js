// Версія CSS/JS для кожнай зборкі: браўзеры і кэш hoster.by бачаць новы адрас
// (/css/style.css?v=...) і забіраюць свежы файл, а не старую копію.
const crypto = require("crypto");
const fs = require("fs");
module.exports = () => {
  const h = crypto.createHash("md5");
  for (const f of ["src/css/style.css", "src/js/main.js"]) {
    try { h.update(fs.readFileSync(f)); } catch (e) {}
  }
  return h.digest("hex").slice(0, 10);
};
