"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createGreeting = createGreeting;
function createGreeting(name) {
    var trimmedName = name.trim();
    if (trimmedName.length === 0) {
        throw new Error("Name must not be blank.");
    }
    return "Hello, ".concat(trimmedName, "! Your TypeScript setup works.");
}
