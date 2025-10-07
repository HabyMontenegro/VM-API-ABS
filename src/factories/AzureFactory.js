const AbstractCloudFactory = require("./AbstractCloudFactory");
const registry = require("./FactoryRegistry");

const VMAzure = require("../models/vm/VMAzure");
const NetworkAzure = require("../models/network/NetworkAzure");
const StorageAzure = require("../models/storage/StorageAzure");

class AzureFactory extends AbstractCloudFactory {
    createVM(params) {
        return new VMAzure(params);
    }

    createNetwork(params) {
        return new NetworkAzure(params);
    }

    createStorage(params) {
        return new StorageAzure(params);
    }
}


registry.register("azure", AzureFactory);

module.exports = AzureFactory;
