import { EventEmitter } from "node:events";

const button = new EventEmitter();
button.on("click", () => console.log("Listener 1: button clicked"));
button.on("click", () => console.log("Listener 2: update interface"));

const appEvents = new EventEmitter();
appEvents.on("greet", (name) => console.log(`Hello, ${name}!`));
appEvents.on("exit", (code) => console.log(`Exit event received with code ${code}.`));

appEvents.emit("greet", "Student");
appEvents.emit("exit", 0);
button.emit("click");

console.log("1. Synchronous start");
process.nextTick(() => console.log("2. process.nextTick callback"));
setTimeout(() => console.log("3. setTimeout callback"), 0);
setImmediate(() => console.log("4. setImmediate callback"));
console.log("5. Synchronous end");
