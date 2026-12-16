const event = require('events');
const eventEmitter = new event.EventEmitter();      
setTimeout(function() {
    eventEmitter.emit('event1');
    console.log("This is event1 event callback function works after 2 seconds");
}, 2000);
setTimeout(function() {
    eventEmitter.emit('event1');
    console.log("This is event1 event callback function works after 3 seconds");
}, 3000);
eventEmitter.on('event1', function() {
    console.log("This is event1 event callback function works after 2 seconds");
});
console.log("This is event1 event callback function works before Timer call back function");
eventEmitter.emit('event1');
eventEmitter.emit('event1');