


const formatValue = (value: string| number| boolean): string | number | boolean => {
    if (typeof value === "string"){
    return value.toUpperCase();
}
if(typeof value === "number"){
    return value * 10;
}
if (typeof value === "boolean"){
    return !value;
}

throw new Error("Your input is not currect!")

}








const getLength = (value: string | any[]): number =>{
    if (typeof value === "string"){
        return value.length;
    }
    if (Array.isArray(value)){
        return value.length
    }

    throw new Error("value array is not currect")
}



class Person {
    name : string;
    age : number;

    constructor(name: string, age: number){
        this.name = name
        this.age = age
    }


    getDetails(): string{
        return `Name: ${this.name}, Age: ${this.age}`
    }
}


type T_RatingInput = {
    title : string;
    rating : 1 | 2 |3 | 4 | 5;
}

const filterByRating = (value : T_RatingInput[]) => {
    const updatedArray = value.reduce((acc, cur)=>{
        
    }, [])
}