export function validationNumberInput (value:string){
    if (isNaN(Number(value))){
        return ""
    } else {
        return value
    }
}