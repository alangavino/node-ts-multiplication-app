export interface CreateTableUseCase{

    execute : (options: CreateTableOptions) => string;
};

export interface CreateTableOptions{
    base: number;     // cuando no pones nada es obligatorio 
    limit?: number;  // ? significa que es opcional en una interfaz esto sinofinca que puedes mandar el limit  no  { base: 5 }; asi por ejmplo no mando lmit y queda
}



export class Createtable implements CreateTableUseCase{


    constructor(
      /*
      * DI - Injection dependencies 
       */

    ){}



    execute({base, limit=10}: CreateTableOptions){  // cuando nomandes limit el porfecto que tomara sera  limit=10(desesctructuracuion con valor por dedecto)

            let outputMessage = '';

            for (let i = 1; i <= limit; i++) {    
                outputMessage += `${base} x ${i} = ${base * i}\n`;      

                }

            return outputMessage;
         }
}