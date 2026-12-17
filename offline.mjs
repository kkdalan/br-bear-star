import { readFileSync, writeFileSync } from "node:fs";
const html = readFileSync("dist/index.html", "utf8");
const inline = html
  .replace(
    /<script [^>]*src="([^"]+)"[^>]*><\/script>/,
    (_, file) =>
      '<script type="module">' +
      readFileSync("dist/" + file, "utf8").replaceAll(
        "</script>",
        "<\\/script>",
      ) +
      "</script>",
  )
  .replace(
    /<link rel="stylesheet" [^>]*href="([^"]+)"[^>]*>/,
    (_, file) => "<style>" + readFileSync("dist/" + file, "utf8") + "</style>",
  );
writeFileSync("BrBearStar.html", inline);
