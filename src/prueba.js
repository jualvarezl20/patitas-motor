const a={dato:"Vacunación",siguinte:null}
const b={dato:"Vacunación",siguinte:null}
const c={dato:"Vacunación",siguinte:null}

a.siguinte=b
b.siguinte=c
a.siguinte=null

let actual = a, n=0

while (actual !==null){
    n++
    actual=actual.siguinte
}

console.log(n)
