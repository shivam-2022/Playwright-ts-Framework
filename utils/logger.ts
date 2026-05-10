export class Logger{
    static info(message:string){
        console.log(`Info: ${message}`)
    }

    static error(message:string){
        console.log(`Error: ${message}`)
    }
}