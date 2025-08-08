// function bike(){
//   const km = document.getElementById("bike").value;
//   let price = 60;
//   alert(`For ${km}KM price is ${km*price}`);
  
// }

// function auto(){
//   const km = document.getElementById("auto").value;
//   let price = 120
// alert(`For ${km}KM price is ${km*price}`);
  
// }



const person1 = {
  name:"Sunil wilson",
  greet:function(){
    console.log(`This is ${this.name}`);
  }
}
const person2 = {
  name:"Dinesh",
  greet:person1.greet
}

person1.greet()
person2.greet()