// src/factories/FactoryRegistry.js
class FactoryRegistry {
    constructor() {
        this.factories = {};
    }

    register(provider, factoryClass) {
        this.factories[provider.toLowerCase()] = factoryClass;
    }

    getFactory(provider) {
        return this.factories[provider.toLowerCase()];
    }
}

module.exports = new FactoryRegistry();
