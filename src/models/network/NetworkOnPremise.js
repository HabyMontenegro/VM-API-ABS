const NetworkProduct = require("./NetworkProduct");

class NetworkOnPremise extends NetworkProduct {
    constructor({ vlanId, switchPort, bandwidthMbps }) {
        super("On-Premise");
        this.vlanId = vlanId;         
        this.switchPort = switchPort;  
        this.bandwidthMbps = bandwidthMbps; 
    }
}

module.exports = NetworkOnPremise;
