function merge(arr, start, mid, end) {
    const temp = [];
    let i = start;
    let j = mid + 1;

    while (i <= mid && j <= end) {
        if (arr[i] < arr[j]) {
            temp.push(arr[i++]);
        } else {
            temp.push(arr[j++]);
        }
    }

    while (i <= mid) temp.push(arr[i++]);
    while (j <= end) temp.push(arr[j++]);

    for (let k = 0; k < temp.length; k++) {
        arr[start + k] = temp[k];
    }
}

function mergeSort(arr, start = 0, end = arr.length - 1) {
    if (start >= end) return arr;

    const mid = Math.floor(start + (end - start) / 2);

    mergeSort(arr, start, mid);
    mergeSort(arr, mid + 1, end);

    merge(arr, start, mid, end);

    return arr;
}

console.log(mergeSort([]));
console.log(mergeSort([73]));
console.log(mergeSort([3, 2, 5, 1, 4]));
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergeSort([105, 79, 100, 110]));