class StorageProduct {
    constructor(provider) {
        if (new.target === StorageProduct) {
            throw new Error("No se puede instanciar StorageProduct directamente; es una clase abstracta.");
        }
        this.provider = provider;
    }
}

module.exports = StorageProduct;
