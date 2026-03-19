export function record<const T extends readonly (readonly [PropertyKey, any])[]>(
    entries: T
): {
        [K in T[number]as K[0]]: Extract<T[number], readonly [K[0], any]>[1]
    } {
    return Object.fromEntries(entries) as any;
}