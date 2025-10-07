const StorageProduct = require("./StorageProduct");

class StorageAzure extends StorageProduct {
    constructor({ diskSku, sizeGB, managedDisk }) {
        super("Azure");
        this.diskSku = diskSku;          
        this.sizeGB = sizeGB;            
        this.managedDisk = managedDisk;  
    }
}

module.exports = StorageAzure;
