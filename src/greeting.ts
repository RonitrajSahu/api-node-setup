export function createGreeting(name: string): string {
    const trimmedName = name.trim();

    if (trimmedName.length === 0) {
        throw new Error("Name must not be blank.");
    }
    return `Hello, ${trimmedName}! Your TypeScript setup works.`;
}
