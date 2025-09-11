const age = 22;
const name = "abhishek"   // U mean untracked

const DOB = "01/01/1001"

let fun = function(){
    console.log("hello");
}
fun()

function calci(a,b){
    return a+b;
}

calci()

//  commiting this 
// git blame index.js  -> it show all changes with time and by whom

// 1st tarika h revert krna k -> git reset --hard 2388ecd [tracking id]
// 2nd tarika -> git revert id -> kisi bhi purani file m jake  jo bhi us file m changes hua tha like jo delete hua tha wo wapas a jyga or jo add hua the wo delete ho jyga
