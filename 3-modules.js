const names = require('./name')
const sayHi = require('./utils')
const items = require('./alternative_flavor')
require("./7-mind-grenade")

console.log(__filename);
sayHi("Susan")
sayHi(names.john)
sayHi(names.peter)

items.items.map(item => console.log(item))
console.log(items.singlePerson.name)