
let data=[1, 2, [3, 4, 5, [6, [7, [9]]], 10]];
// function Inbuild(arr){
//     return data.flat(Infinity);
// }
// console.log(Inbuild(data));



function simplerecurtion(data) {
    let result = [];
    function getin(newarr) {
        for (let i = 0; i < newarr.length; i++) {
            if (Array.isArray(newarr[i])) {
                getin(newarr[i]);

            }else{
                result[result.length] = newarr[i];
            }

        }

    }
    getin(data);
    return result;
}
console.log(simplerecurtion(data));



// function foreach(data){
//     let result=[];
//      getin(data);
//     function getin(arr){
//         arr.forEach(item=> {
//             if(Array.isArray(item)){
//                 getin(item);
//             }else{
//                 result.push(item);
//             }
            
//         });
//     }
   
//     return result;
// }

// console.log(foreach(data));



// function simpleReduce(data){
//     return data.reduce((res,item)=>{
//         if(Array.isArray(item)){
//             return res.concat(simpleReduce(item));
//         }else{
//             res.push(item);
//             return res;
//         }

//     },[])
// }
// console.log(simpleReduce(data));

 