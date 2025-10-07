const VMProduct = require("./VMProduct");

class VMGCP extends VMProduct {
    constructor({ machineType, zone, image, project }) {
        super("GCP");
        this.machineType = machineType;  
        this.zone = zone;                
        this.image = image;              
        this.project = project;          
    }
}

module.exports = VMGCP;
