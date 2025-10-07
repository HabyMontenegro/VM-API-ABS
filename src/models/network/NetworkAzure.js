const NetworkProduct = require("./NetworkProduct");

class NetworkAzure extends NetworkProduct {
    constructor({ virtualNetwork, subnetName, nsg }) {
        super("Azure");
        this.virtualNetwork = virtualNetwork; 
        this.subnetName = subnetName;         
        this.nsg = nsg;                       
    }
}

module.exports = NetworkAzure;
