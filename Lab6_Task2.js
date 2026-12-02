function traverseArray(arr) {
    console.log("Array Elements:");

    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
    }
}
function searchElement(arr, search) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === search) {
            return i;
        }
    }

    return -1;
}
function sortArray(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }

    console.log("Sorted Array:", arr);
}
function reverseArray(arr) {
    let start = 0;
    let end = arr.length - 1;

    while (start < end) {
        let temp = arr[start];
        arr[start] = arr[end];
        arr[end] = temp;

        start++;
        end--;
    }
    console.log("Reversed Array:", arr);
}
let numbers = [50, 20, 40, 10, 30];
traverseArray(numbers);
let search = 40;
let result = searchElement(numbers, search);
if (result !== -1) {
    console.log("Element found at index:", result);
}
else {
    console.log("Element not found");
}
sortArray(numbers);
reverseArray(numbers);
