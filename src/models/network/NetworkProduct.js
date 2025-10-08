class NetworkProduct {
    constructor(provider) {
        if (new.target === NetworkProduct) {
            throw new Error("No se puede instanciar NetworkProduct directamente; es una clase abstracta.");
        }
        this.provider = provider;
    }
}

module.exports = NetworkProduct;
