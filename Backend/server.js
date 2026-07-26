const http = require("http");
const fs = require("fs");
const path = require("path");

const envPath = path.join(__dirname, "..", ".env");

if (fs.existsSync(envPath)) {
  fs.readFileSync(envPath, "utf8")
    .split("\n")
    .forEach((line) => {
      const [key, value] = line.trim().split("=");
      if (key && value) process.env[key] = value;
    });
}

const appName = process.env.APP_NAME || "Simple App";
const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  if (req.url.startsWith("/api/hello")) {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      message: `Hello from backend! App name is ${appName}`
    }));
    return;
  }

  const filePath = path.join(__dirname, "..", "frontend", "index.html");
  const html = fs.readFileSync(filePath, "utf8");

  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(html);
});

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});