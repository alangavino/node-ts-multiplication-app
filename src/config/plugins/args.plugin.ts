
import { argv0 } from 'node:process';
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';


//export const yarg = yargs(process.argv).parse();    // parse() asi es asyncrono
//hideBin esto oculta los paths      'C:\\Users\\ALAN\\GAVINO\\documentos y proyectos trabajo\\Estudios\\udemi\\node js\\nodeworspace\\04-multiplication\\node_modules\\ts-node\\dist\\bin.js',
export const yarg = yargs(hideBin(process.argv))  // con obtion le estamos dando caracteristicas por asi decirlo al algunmento b
.option('b',{
  alias:'base',    
  type:'number',
  demandOption:true,  // esto es obligatooio esdecir le  va obligar a poner la b 
  describe:'Es la base de la tabla de multiplicar'
  
})
.option('l',{
  alias:'limit',   
  type:'number',
  default:10,  // valor por defecto
  describe:'Es el limite de la tabla de multiplicar'
})
.option('s',{  // cuando mandas solo la 's' cmo argumento quiere decir true y cuando no mandas nada es falsee
  alias:'show',
  type:'boolean',
  default:false,
  describe:'Muestra la tabla de multiplicar en consola'
})
.option('n',{  // cuando mandas solo la 's' cmo argumento quiere decir true y cuando no mandas nada es falsee
  alias:'name',
  type:'string',
  default:'multiplication-table',
  describe:'File name'
})
.option('d',{  // cuando mandas solo la 's' cmo argumento quiere decir true y cuando no mandas nada es falsee
  alias:'destination',
  type:'string',
  default:'outputs',
  describe:'File destination'
})
.check((argv,options)=>{  // con check podemos hacer validaciones
  if (isNaN(argv.b)) { //La función isNaN() significa "is Not a Number" (¿no es un número?).
    throw 'La base tiene que ser un numero';
  }
  if(argv.b<1) throw 'La base tiene que ser mayor que 0';
  
  if (isNaN(argv.l)) {
    throw 'El limite tiene que ser un numero';
  }
  return true;  // si todo esta bien retornamos true        
})
.parseSync(); // parseSync() asi es sincrono

