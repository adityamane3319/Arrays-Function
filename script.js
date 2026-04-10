const arr = [2, 4, 16, 32, 64, 128, 5653, 875232438];

// Find maximum number = Arrow Function
function findMax(arr) {
    let max = arr[0];   

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];  
        }
    }
    return max;
}

// Calculate sum = Anonymous Function
function findSum(arr) {
    let sum = 0;

    for (let i = 0; i < arr.length; i++) {
        sum = sum + arr[i];
    }

    return sum;
}

// Count odd numbers = Regular Function
function countOdd(arr) {
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 !== 0) {  
            count++;
        }
    }

    return count;
}

console.log("Array:", arr);
console.log("Maximum number:", findMax(arr));
console.log("Sum of all elements:", findSum(arr));
console.log("Count of odd numbers:", countOdd(arr));