

/* (()=>{
  console.log('Esto es una prueba');
})();
 */

/* ( async()=>{
  console.log('Esto es una prueba');
})();
 */

import { yarg } from "./config/plugins/args.plugin";
import { ServerApp } from "./presentation/server-app";


( async()=>{
  //main()
 await main() ;
})();





 async function main(){
 
 const {b:base,l:limit,s:show,n:fileName,d:fileDestination} = yarg;  // desestructuracion

  ServerApp.run({base,limit,show,fileName,fileDestination});  // asi mandamos los argumentos a la funcion run

 }