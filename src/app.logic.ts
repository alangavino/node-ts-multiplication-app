
import * as fs from "fs";

import { yarg } from "./config/plugins/args.plugin";  

 /* const tabla = yarg.b;
const limite = yarg.l;
const mostrar = yarg.s; */
const {b:tabla,l:limite,s:mostrar} = yarg;  // destructuring Aquí estás haciendo desestructuración con alias ese : es como as

let mensage = `
    ==========================
      Multiplication Table                                          
    ==========================\n`;

 
    for (let i = 1; i <= limite; i++) {    
      const multilicacion= `${tabla} x ${i} = ${tabla * i}\n`;
     mensage += multilicacion

  }


 if (mostrar) {
    console.log(mensage);
  }
 
 

const outputDir = "output";

  if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
   
}
  fs.writeFileSync(`${outputDir}/tabla-${tabla}.txt`, mensage);  
  console.log('se registro correctamente');
 
 