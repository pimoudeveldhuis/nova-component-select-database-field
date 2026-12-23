export function parseValue(value) {
    if (Array.isArray(value)) {
        return [...value]
    }

    try {
        const parsed = JSON.parse(value)
        return Array.isArray(parsed) ? parsed : []
    } catch {
        return []
    }
}
