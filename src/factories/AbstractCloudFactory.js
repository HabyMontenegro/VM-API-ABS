class AbstractCloudFactory {
    createVM(params) {
        throw new Error("Método createVM() debe implementarse en la subclase");
    }

    createNetwork(params) {
        throw new Error("Método createNetwork() debe implementarse en la subclase");
    }

    createStorage(params) {
        throw new Error("Método createStorage() debe implementarse en la subclase");
    }
}

module.exports = AbstractCloudFactory;
