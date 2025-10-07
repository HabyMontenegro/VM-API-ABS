const AbstractCloudFactory = require("./AbstractCloudFactory");
const registry = require("./FactoryRegistry");

const VMOnPremise = require("../models/vm/VMOnPremise");
const NetworkOnPremise = require("../models/network/NetworkOnPremise");
const StorageOnPremise = require("../models/storage/StorageOnPremise");

class OnPremiseFactory extends AbstractCloudFactory {
    createVM(params) {
        return new VMOnPremise(params);
    }

    createNetwork(params) {
        return new NetworkOnPremise(params);
    }

    createStorage(params) {
        return new StorageOnPremise(params);
    }
}

registry.register("onpremise", OnPremiseFactory);
module.exports = OnPremiseFactory;
