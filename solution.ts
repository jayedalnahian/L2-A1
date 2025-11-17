const formatValue = (value: string | number | boolean): string | number | boolean => {
    if (typeof value === "string") {
        return value.toUpperCase();
    }
    if (typeof value === "number") {
        return value * 10;
    }
    if (typeof value === "boolean") {
        return !value;
    }

    throw new Error("Your input is not correct!");
};


const getLength = (value: string | any[]): number => {
    if (typeof value === "string") {
        return value.length;
    }
    if (Array.isArray(value)) {
        return value.length;
    }

    throw new Error("Value is not valid!");
};


class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    getDetails(): string {
        return `Name: ${this.name}, Age: ${this.age}`;
    }
}


type T_RatingInput = {
    title: string;
    rating: 1 | 2 | 3 | 4 | 5;
};

const filterByRating = (items: T_RatingInput[]): T_RatingInput[] => {
    return items.filter((item) => item.rating >= 4);
};


interface T_Users {
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

const filterActiveUsers = (users: T_Users[]): T_Users[] => {
    return users.filter((user) => user.isActive);
};


interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}

const printBookDetails = (book: Book): void => {
    console.log(
        `Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${book.isAvailable ? 'Yes' : 'No'}`
    );
};


const getUniqueValues = <T extends string | number>(array1: T[], array2: T[]): T[] => {
    const uniqueValue = new Set<T>();
    for (let i = 0; i < array1.length; i++) uniqueValue.add(array1[i]);
    for (let i = 0; i < array2.length; i++) uniqueValue.add(array2[i]);
    return Array.from(uniqueValue);
};


interface Products {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}

const calculateTotalPrice = (products: Products[]): number => {
    return products.reduce((total, product) => {
        const productPrice = product.price * product.quantity;
        const finalPrice =
            product.discount && product.discount >= 0 && product.discount <= 100
                ? productPrice * (1 - product.discount / 100)
                : productPrice;

        return total + finalPrice;
    }, 0);
};
