# Experiment 1: Node.js Event-Driven Programming and Event Loop

## Aim
Use `EventEmitter` for custom and DOM-like events, then compare synchronous code, `process.nextTick()`, timers, and immediates.

## Run
```powershell
node event-demo.js
```

## Result
The custom listeners run synchronously when their events are emitted. The synchronous messages appear before queued callbacks, and `process.nextTick()` runs before event-loop callbacks. The order of `setTimeout(0)` and `setImmediate()` from the main module can vary.
