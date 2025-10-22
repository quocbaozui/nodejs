const { log } = require("console")
const os = require("os")

// info about current user
const user = os.userInfo()
console.log(user);

// method returns the system uptime in seconds
console.log(`The system uptime is ${os.uptime()} seconds`);

const currentOs = {
    name: os.type(), // name of system
    release: os.release(),
    totalMen: os.totalmem(), // total RAM
    freeMen: os.freemem() // free RAM
}
console.log(currentOs);
