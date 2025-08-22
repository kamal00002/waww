 console.log(typeof 1);
 console.log(typeof 1.45);
 console.log(typeof "Hello");
 console.log(typeof true);
 console.log(typeof null);
 console.log(
   typeof {
     name: "sdf",
   }
 );

 console.log(typeof [1, 2, 3, 3, 4, 5]);

 {
   var a = 10;
   {
     let b = a + 3;
     const data = 20;
     console.log(data);
   }
 }

 var $data = 10;
 console.log($data);
 

arithmetic operator(+,-,*,/,%,++,--,**)

{
   let a = 10;
     console.log(a++);  post increment
   console.log(++a);  pre increment
}

 assigment operator(=,+=,-=,*=,/=,%=)
{
     b = 10;
     b %= 3;
     console.log(b);
}

 comparsion operator(==,===,<,<=,>,>=, !=, ?)
{
   m = 40;
   n = "21";
   console.log(m == n);
   console.log(m === n);
   console.log(m != n);
   console.log(m !== n);
   console.log(m <= 40 ? "210" : m <= 70 ? "21" : "23");
}
 logical operator(&&,||,!)
  && = *
  || = +
  ! = opposite

{
   console.log(false && true);
   console.log(true || false);
   console.log(!false);
   console.log(!(!(1 && 1) || 0 || 0 || (!1 && 1 && 0)) && !0);
}
 statement  if-else switch
{
   let a = 80;
   if (a <= 60) {
     console.log("a");
   } else if (a <= 90) {
     console.log("ab");
   } else {
     console.log("z");
   }
}
{
     let a = 80;
     switch (true) {
       case a <= 60:
         console.log("a");
         break;
       case a <= 90:
         console.log("ab");
         break;
       default:
         console.log("z");
     }
}
  --------------------------------------------
{
   for (let i = 0; i < 5; i++) {
     console.log("for", i);
   }
}
{
   let i = 0;
   while (i < 5) {
     console.log("while", i);
     i++;
   }
}
{
   let i = 0;
   do {
     console.log("do-while", i);
     i++;
   } while (i > 5);
}

{
   {
       const fruits = ["Apple", "Banana", "Orange"];
       fruits.forEach((a) => {
           console.log(a);
       });
   }
}

{
   let text = "Nepal";
   console.log(text[3]);
   let temp = "";
   for (let i = 0; i < text.length; i++) {
     temp += text[i];
     console.log(temp);
   }
}

 console.log(1 + 1 + 1 + 23 + "1" + 2 + 3 + 1 + "23");
a = 10;
console.log(a == (a / 2) * 2);