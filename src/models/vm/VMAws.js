const VMProduct = require("./VMProduct");
class VMAws extends VMProduct {
    constructor({ instanceType, region, ami }) {
        super("AWS");
        this.instanceType = instanceType;
        this.region = region;
        this.ami = ami;
    }
}
module.exports = VMAws;
