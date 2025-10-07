const fs = require("fs");
const path = require("path");
const logFile = path.join(__dirname, "../../logs/provision.log");

function logProvision(provider, data) {
    const time = new Date().toISOString();
    fs.appendFileSync(logFile, `[${time}] ${provider}: ${JSON.stringify(data)}\n`);
}

module.exports = logProvision;
