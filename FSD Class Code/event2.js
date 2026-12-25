/*function signup(){
    console.log("Welcome")
    sendConformationEmail()
    sendNotification()
}
function sendConformationEmail(){
    console.log("email send");
}
function sendNotification(){
    console.log("send");
}
signup();*/

const EventEmitter = require("events");
const eventEmitter = new EventEmitter();

eventEmitter.on("Order placed",()=>{
   console.log("Order Placed");
});

emitter.emit("orderplaced");