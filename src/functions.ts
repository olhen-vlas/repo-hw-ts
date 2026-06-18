function sumArray<T extends number | string>(arr: T[]): T {
    if (arr.length === 0) {
        throw new Error('sumArray: array must not be empty');
    }
    let sum: T = arr[0];
    for (let i = 1; i < arr.length; i++) {
        sum = ((sum as unknown as number) + (arr[i] as unknown as number)) as unknown as T;
    }
    return sum;
}

const numbers: number[] = [10, 20, 30, 40, 50];
const strings: string[] = ['Hello, ', 'this ', 'is an ', 'array ', 'of strings.'];

console.log('Sum of numbers:', sumArray(numbers));
console.log('String concatenation:', sumArray(strings));

export {};
