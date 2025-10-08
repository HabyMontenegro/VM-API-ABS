class VMProduct {
    constructor(provider) {
        if (new.target === VMProduct) {
            throw new Error("No se puede instanciar VMProduct directamente; es una clase abstracta.");
        }
        this.provider = provider;
    }
}

module.exports = VMProduct;
