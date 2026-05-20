const fs = require("fs");
const path = require("path");

const dir = path.join(__dirname, "../src/components");
for (const file of fs.readdirSync(dir)) {
  if (!file.endsWith(".tsx")) continue;
  const fp = path.join(dir, file);
  let c = fs.readFileSync(fp, "utf8");
  const before = c;
  c = c.replace(/<motion(\s|>)/g, "<div$1");
  c = c.replace(/<\/motion>/g, "</div>");
  if (c !== before) {
    fs.writeFileSync(fp, c);
    console.log("fixed", file);
  }
}
