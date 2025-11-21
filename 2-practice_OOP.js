function Person(name, age){

    if(typeof age !== 'number' || age <= 0){
        throw new Error("Age must be a number")
    }

    this.name = name;
    this.age = age;
    this.greet = function(){
        return `hello my name is ${this.name}`;
    }
}
let p = new Person("priti", 21);
let a = new Person("priti", -21);
console.log(p.greet());
console.log(a.greet());