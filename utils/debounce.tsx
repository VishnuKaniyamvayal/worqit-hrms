type AnyFunction = (...args: any[]) => any;

export function debounce<T extends AnyFunction>(func: T, wait: number = 300) {
    let timeoutId: ReturnType<typeof setTimeout>;

    return function (...args: Parameters<T>) {
        clearTimeout(timeoutId);

        timeoutId = setTimeout(() => {
            func(...args);
        }, wait);
    }
}