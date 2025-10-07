const VMProduct = require("./VMProduct");

class VMOnPremise extends VMProduct {
    constructor({ cpuCores, ramGB, os, location }) {
        super("On-Premise");
        this.cpuCores = cpuCores;  
        this.ramGB = ramGB;        
        this.os = os;              
        this.location = location;  
    }
}

module.exports = VMOnPremise;
