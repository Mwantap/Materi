// fitur-fitur ES6 :
//1. Deklarasi Variabel Let dan Const
/*
    -let : blok scope, nilainya masih bisa berubah namun tidak dapat di deklarasikan ulang 
    -const : block-scope, nilainya tetap (tidak dapat berubah) serta tidak dapat dideklarasikan ulang
*/

// Contoh let 
let nama = "ucup";
console.log(nama);
nama = "rendy";
console.log(nama);
{
    let nama = "rezky";
    console.log(nama);
    {
        let nama = "test";
        console.log(nama);
        
    }
    
}

// Contoh const 
const phi = Math.PI;
console.log(phi);

{
    const phi = "200";
    console.log(phi);
    {
        const phi = "210";
        console.log(phi);
    }
}

// Arrow Function dan Template Literals
/*
    -Arrow Function : Fungsi Panah -> lebih fleksibel, mudah dipahami dan cepat
    -Template Literals : Cara menulis string dengan menggunakan bactick `` bukan dengan petik '' atau "" 
*/

// Declaration Function
function sayHelloDeclare(nama) {
    //Pertik 2 dan concatenation
    console.log('Hello,' + nama);
    
}
sayHelloDeclare("ucup");

//Expression Function
const sayHelloExpression = function
sayHelloDeclare(nama){
    //Petik 2 operator koma
    console.log("Hello,", nama);
};
sayHelloExpression("rendy");

//Arrow Function 
const sayHelloArrow =(nama)=>{
    //Template Literals
    console.log(`Hello, ${nama}`);
    
};
sayHelloArrow("rezky");
