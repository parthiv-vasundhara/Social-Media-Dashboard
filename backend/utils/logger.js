const morgan = require("morgan");

exports.info = (...args) => {
  console.log("INFO", new Date().toISOString(), ...args);
};
exports.warn = (...args) => {
  console.warn("WARN", new Date().toISOString(), ...args);
};
exports.error = (...args) => {
  console.error("ERROR", new Date().toISOString(), ...args);
};

exports.attachRequestLogger = (app) => {
  morgan.token("date", () =>
    new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })
  );

  morgan.token("ip", (req) => req.ip || req.connection.remoteAddress);

  morgan.token("device", (req) => {
    const ua = req.headers["user-agent"] || "";
    if (/mobile/i.test(ua)) return "Mobile";
    if (/tablet/i.test(ua)) return "Tablet";
    if (/PostmanRuntime/i.test(ua)) return "PostmanRuntime";
    return "Desktop";
  });

  morgan.token("os", (req) => {
    const ua = req.headers["user-agent"] || "";
    if (/windows/i.test(ua)) return "Windows";
    if (/android/i.test(ua)) return "Android";
    if (/iphone|ipad|ipod/i.test(ua)) return "iOS";
    if (/mac os/i.test(ua)) return "Mac OS";
    if (/linux/i.test(ua)) return "Linux";
    if (/PostmanRuntime/i.test(ua)) return "PostmanRuntime";
    return "Unknown OS";
  });

  morgan.token("browser", (req) => {
    const ua = req.headers["user-agent"] || "";
    if (/chrome/i.test(ua)) return "Chrome";
    if (/firefox/i.test(ua)) return "Firefox";
    if (/safari/i.test(ua) && !/chrome/i.test(ua)) return "Safari";
    if (/edge/i.test(ua)) return "Edge";
    if (/msie|trident/i.test(ua)) return "IE";
    if (/PostmanRuntime/i.test(ua)) return "PostmanRuntime";
    return "Unknown Browser";
  });

  const format =
    ":date | IP: :ip | Device: :device | OS: :os | Browser: :browser | :method :url :status :res[content-length] - :response-time ms";

  app.use(morgan(format));
};
