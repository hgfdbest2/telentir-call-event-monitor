import Telentir from '@silyze/telentir-sdk';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.TELENTIR_API_KEY;
if (!apiKey) {
    throw new Error('Missing TELENTIR_API_KEY in environment variables.');
}

// Check initialization of the Telentir SDK with required parameters
const api = new Telentir({
    apiKey: apiKey,
    // Include all required properties for SDK initialization, possibly checking the SDK documentation for what else is needed
    channel: 'someChannel',  // Placeholder: Add the correct property based on actual SDK requirements
});

// Main entry for event monitoring logic
async function main() {
    try {
        console.log('Starting Telentir Call Event Monitor...');
        // Add additional monitoring logic here
    } catch (error: unknown) {
        console.error(`Error: ${error instanceof Error ? error.message : 'Unknown error occurred.'}`);
    }
}

main();