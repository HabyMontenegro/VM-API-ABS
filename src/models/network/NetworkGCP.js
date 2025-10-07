const NetworkProduct = require("./NetworkProduct");

class NetworkGCP extends NetworkProduct {
    constructor({ networkName, subnetwork, firewallRules }) {
        super("GCP");
        this.networkName = networkName;     
        this.subnetwork = subnetwork;       
        this.firewallRules = firewallRules; 
    }
}

module.exports = NetworkGCP;
