const StorageProduct = require("./StorageProduct");
class StorageAws extends StorageProduct {
    constructor({ volumeType, sizeGB, encrypted }) {
        super("AWS");
        this.volumeType = volumeType;
        this.sizeGB = sizeGB;
        this.encrypted = encrypted;
    }
}
module.exports = StorageAws;
