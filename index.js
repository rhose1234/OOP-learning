class Student {
    constructor(name, age, course) {
        this.name = name
        this.age = age
        this.course = course
    }
introduce() {
    console.log(`Hi, i'm ${this.name} a ${this.age} year old and i'm currently studdying ${this.course}`)
}

}
const studentOne = new Student("Marvelous", 20, "OOP")
const studentTwo = new Student("Rose", 30, "React Bacics")
studentOne.introduce()
studentTwo.introduce()


//Encapsulation

class User {
    #password;
    constructor(username, password){
        this.username = username
        this.#password = password

    }
    message(){
        console.log(`Dear ${this.username}, You have successfully created an account and your password is ${this.#password}`)
    }
}
const userOne = new User("Marvelous", "Marvel@12345")
userOne.message()