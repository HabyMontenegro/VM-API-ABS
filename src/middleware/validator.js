function validateProvisionInput(req, res, next) {
    const { provider, vmParams, networkParams, storageParams } = req.body;

    if (!provider) {
        return res.status(400).json({ success: false, error: "Proveedor requerido" });
    }

    // Definir parámetros esperados por proveedor
    const expected = {
        aws: ["instanceType", "region", "ami"],
        azure: ["size", "resourceGroup", "image", "region"],
        gcp: ["machineType", "zone", "image", "project"],
        onpremise: ["cpuCores", "ramGB", "os", "location"]
    };

    const allowed = expected[provider.toLowerCase()];
    if (!allowed) {
        return res.status(400).json({ success: false, error: "Proveedor no soportado" });
    }

    // Validar campos inesperados en vmParams
    const invalidFields = Object.keys(vmParams || {}).filter(f => !allowed.includes(f));
    if (invalidFields.length > 0) {
        return res.status(400).json({
            success: false,
            error: `Campos no permitidos para ${provider}: ${invalidFields.join(", ")}`
        });
    }

    next();
}

module.exports = validateProvisionInput;
