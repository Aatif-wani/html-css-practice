// const makes the variable binding constant, not the contents of the array constant.
const arr =[1, 2, 3, 4];
console.log(arr);
const n =1;
console.log(addNum(arr,n));

function addNum(array,num){
    for(let i =0; i< array.length;i++ ){
        array[i] +=num;

    }
    return array;
}
console.log(arr);

function addArrays(array1, array2) {
        const result = [];

        for (let i = 0; i < array1.length; i++) {
          result.push(array1[i] + array2[i]);
        }

        return result;
      }

      console.log(addArrays([1, 1, 2], [1, 1, 3]));
      console.log(addArrays([1, 2, 3], [4, 5, 6]));
