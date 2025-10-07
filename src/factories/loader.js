// src/factories/loader.js
const fs = require("fs");
const path = require("path");

const dir = __dirname;
fs.readdirSync(dir).forEach(file => {
    if (
        file.endsWith(".js") &&
        !["AbstractCloudFactory.js", "FactoryRegistry.js", "loader.js"].includes(file)
    ) {
        require(path.join(dir, file));
    }
});
