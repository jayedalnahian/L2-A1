## প্রশ্ন ১: What are some differences between interfaces and types in TypeScript?

Interface  হলো কোনো অবজেক্ট এর কাঠামো যেখানে অবজেক্ট এর কি কি প্রোপার্টি থাকবে তা    নির্ধারণ করা যায় এবং সেই প্রোপার্টি গুলো নির্দিষ্ট টাইপ নির্ধারণ করে দেয়া যায়।

interface Person {
    name: string;
    age: number;
}


Type হলো Typescript এ টাইপ নির্ধারণ করার আরেকটি উপায়। যেখানে শুধু object নয়, primitive , union , tuple , function কে টাইপ হিসেবে ব্যবহার করা যায়।

type ID = string | number;
type Point = [number, number];




## প্রশ্ন ২: Provide an example of using union and intersection types in TypeScript.

# Union type ব্যবহার করা হয় যখন একটি ভ্যারিয়েবল একাধিক টাইপের হতে পারে।

type StringOrNumber = string | number;

let value: StringOrNumber;

value = 42;       // Right
value = "Hello";  // Right
// value = true;  // Wrong


# Intersection type ব্যবহার করা হয় যখন একটি অবজেক্ট একাধিক টাইপের বৈশিষ্ট্য একসাথে রাখতে চায়।

interface Person {
    name: string;
    age: number;
}

interface Student {
    roll: number;
    department: string;
}

type Staff = Person & Student;

const staffMember: Staff = {
    name: "Rakib",
    age: 28,
    roll: 101,
    department: "CSE"
};