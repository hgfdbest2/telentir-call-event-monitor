// Utility functions for the project

type Error = any; // Placeholder type definition

export function logError(error: Error) {
    if (error instanceof Error) {
        console.error(`Error: ${error.message}`);
    } else {
        console.error(`Unknown error occurred.`);
    }
}