const AbstractCloudFactory = require("./AbstractCloudFactory");
const registry = require("./FactoryRegistry");
const VMAws = require("../models/vm/VMAws");
const NetworkAws = require("../models/network/NetworkAws");
const StorageAws = require("../models/storage/StorageAws");

class AWSFactory extends AbstractCloudFactory {
    createVM(params) {
        return new VMAws(params);
    }

    createNetwork(params) {
        return new NetworkAws(params);
    }

    createStorage(params) {
        return new StorageAws(params);
    }
}

registry.register("aws", AWSFactory);
module.exports = AWSFactory;
