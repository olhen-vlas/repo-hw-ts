const sumArray = <T extends number | string>(arr: T[]): T => {
    if (arr.length === 0) {
        throw new Error('sumArray: array must not be empty');
    }
    return arr.reduce((acc: T, curr: T): T =>
        ((acc as unknown as number) + (curr as unknown as number)) as unknown as T
    );
};

const numbers: number[] = [5, 15, 25, 35, 45];
const strings: string[] = ['Arrow ', 'function ', 'is ', 'working!'];

console.log('Sum of numbers (arrow):', sumArray(numbers));
console.log('String concatenation (arrow):', sumArray(strings));

export {};
