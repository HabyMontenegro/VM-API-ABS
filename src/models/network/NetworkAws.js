const NetworkProduct = require("./NetworkProduct");
class NetworkAws extends NetworkProduct {
    constructor({ vpcId, subnet, securityGroupId }) {
        super("AWS");
        this.vpcId = vpcId;
        this.subnet = subnet;
        this.securityGroupId = securityGroupId;
    }
}
module.exports = NetworkAws;
