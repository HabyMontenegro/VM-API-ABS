// src/utils/idGenerator.js
function generateId(provider, prefix) {
    return `${provider}-${prefix}-${Date.now()}`;
}
module.exports = generateId;
