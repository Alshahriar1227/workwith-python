// let myString="shahriar"
// let myNumber: number=456
// let myBoolen:boolean=false
// let myBigInt:bigint=1000n

// console.log(myString)

// const sum=(a:number,b:number)=>{
//     return a+b
// }
// console.log(sum(170,150))

// const arr:string[] =["rakib","minhaz"]



// const ar: Array<string>=["rakib","minhaz"]

// tuple
// const twoNumber:readonly[number,number]=[23.648,879.90]
// twoNumber.push(490)




// const contactName=(fristName:string,lastName ?:string)=>{
//     if(!lastName)
//     {
//         return fristName;
//     }
//     return fristName+" "+lastName
// }
// console.log(contactName("rakib"))


// const greetings=(fullName:string,gretting: string="HELLO")=>{
//     console.log(greetings+" "+fullName)
// }

// greetings("rakib")


// const sum=(...numbers:number[])=>{
//     return numbers.reduce((total,sum)=>total+sum,0)
// }


// const re=sum(1,3,4,5)

const logUserAction=(...args:[string,number,boolean])=>{
    const [name,age,isActive]=args
    console.log("my name is:"+name+"age:"+age)
}
logUserAction("rakib",30,false)