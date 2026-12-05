"use strict";
// Utility functions for the project
Object.defineProperty(exports, "__esModule", { value: true });
exports.logError = logError;
function logError(error) {
    if (error instanceof Error) {
        console.error(`Error: ${error.message}`);
    }
    else {
        console.error(`Unknown error occurred.`);
    }
}
