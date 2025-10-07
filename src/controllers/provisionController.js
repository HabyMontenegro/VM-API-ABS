const registry = require("../factories/FactoryRegistry");
require("../factories/loader");
const logProvision = require("../middleware/logger");
const generateId = require("../utils/idGenerator");

exports.provisionResources = (req, res) => {
    const { provider, vmParams, networkParams, storageParams } = req.body;

    const FactoryClass = registry.getFactory(provider);
    if (!FactoryClass) {
        return res.status(400).json({ success: false, error: "Proveedor no soportado" });
    }

    try {
        const factory = new FactoryClass();

        const vm = factory.createVM(vmParams);
        vm.id = generateId(provider, "vm");

        const network = factory.createNetwork(networkParams);
        network.id = generateId(provider, "net");

        const storage = factory.createStorage(storageParams);
        storage.id = generateId(provider, "disk");

        const result = { vm, network, storage };

        logProvision(provider, { success: true, result });

        res.json({
            success: true,
            message: "Recursos aprovisionados correctamente",
            resources: {
                provider,
                vmId: vm.id,
                networkId: network.id,
                storageId: storage.id
            }
        });

    } catch (err) {
        logProvision(provider, { success: false, error: err.message });
        res.status(500).json({ success: false, error: err.message });
    }
};
