const StorageProduct = require("./StorageProduct");

class StorageGCP extends StorageProduct {
    constructor({ diskType, sizeGB, autoDelete }) {
        super("GCP");
        this.diskType = diskType;   
        this.sizeGB = sizeGB;       
        this.autoDelete = autoDelete; 
    }
}

module.exports = StorageGCP;
