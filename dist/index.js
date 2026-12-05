"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const telentir_sdk_1 = __importDefault(require("@silyze/telentir-sdk"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const apiKey = process.env.TELENTIR_API_KEY;
if (!apiKey) {
    throw new Error('Missing TELENTIR_API_KEY in environment variables.');
}
// Check initialization of the Telentir SDK with required parameters
const api = new telentir_sdk_1.default({
    apiKey: apiKey,
    // Include all required properties for SDK initialization, possibly checking the SDK documentation for what else is needed
    channel: 'someChannel', // Placeholder: Add the correct property based on actual SDK requirements
});
// Main entry for event monitoring logic
async function main() {
    try {
        console.log('Starting Telentir Call Event Monitor...');
        // Add additional monitoring logic here
    }
    catch (error) {
        console.error(`Error: ${error instanceof Error ? error.message : 'Unknown error occurred.'}`);
    }
}
main();
