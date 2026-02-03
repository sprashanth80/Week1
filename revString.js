let name3="Hannah"
let revName3=""

for(let i=name3.length-1;i>=0;i--){
    revName3+=name3.charAt(i)
}
console.log("Reversed name :"+revName3)

if(name3.toLowerCase()===revName3.toLowerCase()){
    console.log("The given name is a palindrome")
}else{
    console.log("The given name is not a palindrome")
}