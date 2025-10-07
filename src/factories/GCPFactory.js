const AbstractCloudFactory = require("./AbstractCloudFactory");
const registry = require("./FactoryRegistry");

const VMGCP = require("../models/vm/VMGCP");
const NetworkGCP = require("../models/network/NetworkGCP");
const StorageGCP = require("../models/storage/StorageGCP");

class GCPFactory extends AbstractCloudFactory {
    createVM(params) {
        return new VMGCP(params);
    }

    createNetwork(params) {
        return new NetworkGCP(params);
    }

    createStorage(params) {
        return new StorageGCP(params);
    }
}

registry.register("gcp", GCPFactory);
module.exports = GCPFactory;
