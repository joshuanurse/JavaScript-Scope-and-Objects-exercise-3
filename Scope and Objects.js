// TODO: Create a global variable called globalCount
var globalCount = 0

// TODO: Create a function that demonstrates local scope
function testlocal(localScope){
  let localcount = 5;
  return localcount
}
// TODO: Create a function that tries to modify both variables
function modify (){
globalCount = 4;
localcount = 3;
}
// TODO: Create a Student constructor function
function Student(name,surname,age,grade){
  this.name=name;
  this.surname=surname;
  this.age=age;
  this.grade=grade;

}
// TODO: Create several student instances
let student1= new Student("Joshua","Nurse","20","12")
let student2= new Student("Qaaid","Soeker","19","12")
let student3= new Student("Raees","Karbelkar","21","12")

// TODO: Create an object literal with nested properties
let person = {
  name: "Joshua",
  age: 20,
  grade: 12,
  // nested objects down here
  address: {
    street: "19 Albany Road",
    city: "Cape Town",
    country: "South Africa"
  }
};
