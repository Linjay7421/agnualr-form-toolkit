export function pair<K extends PropertyKey, V>(key: K, value: V): readonly [K, V] {
    return [key, value] as const;
}