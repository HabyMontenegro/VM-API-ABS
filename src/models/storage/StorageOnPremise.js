const StorageProduct = require("./StorageProduct");

class StorageOnPremise extends StorageProduct {
    constructor({ diskType, capacityGB, raidLevel }) {
        super("On-Premise");
        this.diskType = diskType;     
        this.capacityGB = capacityGB; 
        this.raidLevel = raidLevel;   
    }
}

module.exports = StorageOnPremise;
