const VMProduct = require("./VMProduct");

class VMAzure extends VMProduct {
    constructor({ size, resourceGroup, image, region }) {
        super("Azure");
        this.size = size;                
        this.resourceGroup = resourceGroup; 
        this.image = image;              
        this.region = region;            
    }
}

module.exports = VMAzure;
