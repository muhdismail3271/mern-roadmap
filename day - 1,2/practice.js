// {
//    let text = "The rain in SPAIN stays mainly in the plain";
//    const man = text.match(/ain/gi)
//    console.log(man)
// }
// {
//    let x = `ismailkaranjan@gmail.com`
//    console.log(x.includes(`@`) && x.includes(`.com`));
// }
// {
//    let me = `full stack developer`;
//    console.log(me.split(` `).join(`-`));
// }
// {
//    let domain = `ismailkaranjan@gmail.com`;
//    let dom = domain.slice(domain.indexOf(`@`)+1)
//    console.log(dom);
// }
// {
//    let input = `javascript and java`;
//    let count = 0;
//    for(let x of input){
//       if(x === `a`){count += 1}
//    }
//    console.log(count);
// }
// {
//    let email = `ismailkaranjan@gmail.com`;
//    (email.includes(` `)) ? console.log(`Invalid email`) :
//    (email.includes(`@`) && email.endsWith(`.com`)) ? console.log('Valid email') :
//    console.log(`Invalid email`);
// }
// {
//    let Input = "Order 3 items for 450 rupees";
//    let newar = Input.split(` `);
//    let arr = [];
//    let arr2 = [];
//    for(let x of newar){ 
//       (Number(x)==x) ? arr.push(x) : arr2.push(x);
//    }
//    console.log(arr,arr2);
// }
// {
//    let input = `8921373271`;
//    let arr = [];
//    for(let i=0; i<input.length; i++){
//       (i<6 && i>=0)?arr.push(`*`):arr.push(input[i]);
//    }
//    console.log(arr.join(``));
// }
// {
//    let input = "Hello my name is Leo Messi";
//    let arr = input.split(` `);
//    let arr2 = [];
//    for(let x of arr){
//          if(x[0]===x[0].toUpperCase()){arr2.push(x)}
//    }
//    console.log(arr2);
// }
// {
//    let input = `rotator`;
//    (input.split(``).slice().reverse().join(``) === input)?console.log(true):console.log(false);
// }
// {
//    function Username(input){
//       return (input.match(/^[a-z]/) && !input.includes(` `) && input.length >= 6)? `Username is valid`: `Invalid Username!!`;
//    }
//    console.log(Username(`ismail`));
//    console.log(Username(`1ismial`));
//    console.log(Username(`isu`));
// }
// {
//    function Password(input){
//       let num = `1234567890`;
//       let n = `~!@#$%^&*-_=+?`;
//       let amm = n.split(``);
//       let arr = num.split(``);
//       let flag = 0;
//       let f=0;
//       for(let i=0; i<arr.length; i++){
//          if(input.includes(arr[i])) {flag = 1; break;}

//       }
//       for(let j=0; j<amm.length; j++){
//          if(input.includes(amm[j])) {f = 1; break;}
//       }
//       return (input.length >= 8 && f==1 && flag==1)?`Password is strong`:`weak password`;
//    }
//    console.log(Password(`ismailmama@11`));
//    console.log(Password(`ismail12`));
//    console.log(Password(`isu@mail`));
// }
// {
//    function Name(Input){
//       let arr = Input.split(` `);
//       let str = ``;
//       for(let x of arr){
//          for(let i=0; i<x.length; i++){
//             (i==0)?str+=x[0].toUpperCase():str+=x[i].toLowerCase();
//          } 
//          str+=` `
//       }
//       return str;
//    }
//    console.log(Name(`jOhN doE`));
// }
// {
//    let aRR = [0,1,2,3,4,{key:`value`}]
//    delete aRR[5].key
//    console.log(typeof aRR[3])
//    console.log(aRR.indexOf(`ismail`))
//    console.log(aRR);
// }
// {
//    const numbers = [4, 9, 16, 18, 27, 32, 29];
//    let first = numbers.findLast(find);
//    function find(value, index, array) {
//       return value > 18
//    }
//    console.log(first)
// }
// {
//    console.log([1,2,34,4].find((x,y,e)=> e.length > 5))
// }
// {
//    const cars = [
//       {type:"Volvo", year:2016},
//       {type:"Saab", year:2001},
//       {type:"BMW", year:2010}
//    ];cars.sort((a,b)=> b.year -a.year);
//    console.log(cars);
// }
// {
//    const numbers1 = [[45, 4],[9, 16], [25]];
//    console.log(numbers1.map(function(num){
//       return num.map(value => value * 10)
//    }))
// }
// {
//    const dates = ["2024-1-10", "2025-2-20", "2026-3-30"];
//    console.log(dates.map(function(element){
//       const parts = element. split("-");
//       return parts.slice().reverse().join(`-`) ;
//    }))
// }
// {
//    let arr = [2,4,7,95,3,46,6,8,0];
//    console.log(arr.filter(value => value % 2 === 0 && value != 0))
//    console.log(arr.filter(value => value % 2 === 1))
// }
// {
//    let arr = [1,2,3,4,5,6,7,8,9,0];
//    let arr2 =[];
//    for(let i=1; i<11; i++){
//       arr2.push(i);
//    }
// }
// {
//    let arr = [10,20,30,40,50,60];
//    arr.forEach((v)=> console.log(v))
// }
// {
//    let arr = [5,10,15];
//    let sum = arr.reduce((t,n) => t+n)
//    console.log(sum)
//}
// {
//    let arr = [2,4,7,95,3,46,6,8];
//    arr.sort((a,b) => a-b)
//    console.log(`Max = ${arr[arr.length-1]}`)
//    console.log(`Min = ${arr[0]}`)
// }
// {
//    console.log(Array.from({length:10}  ))
// }
// {  
//    let arr = [5,2,7,3];
//    console.log(arr.filter(x => x>1).map(v => v*v).reduce((y,x) => y+x));
// }
// {
//    let arr = [2,4,7,95,3,46,6,8,0];
//    console.log(arr.filter(value => value % 2 === 0 && value != 0))
//    console.log(arr.filter(value => value % 2 === 1))
// }
// {
//    let input =  [10, 45, 60, 20]
//    let find = input.findIndex(val => val > 50)
//    console.log(find)
// }
// {
//    let arr = [1,2,3,4,5];
//    [a,b,c,d,e] = arr;
//    [arr[0],arr[1]] = [arr[1],arr[0]]
//    console.log(arr)
// }
// {
//    let arr = [1, [2, [3, [4]]], 5]
//    console.log(arr.flat(Infinity))
// }
// {
//    let arr = [10,20,30];
//    [a,b,c] = arr;
//    console.log(a)
//    console.log(b)
//    console.log(c)
// }
// {
//    let a = 10;
//    let b = 5;
//    [a,b] = [b,a];
//    console.log(a,b);
// }
// {
//    let user = {
//       name: "Rahul",
//       age: 20,
//       city: "Delhi"
//    }

//    let { name,city, age } = user;
//    console.log(name,age)
// }
// {
//    let arr = [1,23,4,5,6];
//    let a,rest;
//    [a,...rest] = arr
//    console.log(a,rest)
// }

// {
//    let arr = [1,2,3,4]
//    let newArr = arr.filter(v => v % 2 === 0)
//             .map(v => v*2)
//             .reduce((v,x) => v+x);
//    console.log(newArr)
// }
// {
//    let arr = [1, [2, 3], [4, 5]]
//    console.log(arr.flat(Infinity).reduce((v,x)=> v+x));
// }