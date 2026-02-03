let name1 = "listen"
let name2 = "silent"

if(name1.length == name2.length)
    {
        console.log("Both names have same length")
    }
else{
    console.log("Names have different length")
}
let sortname1 = name1.split("").sort().join("")
let sortname2 = name2.split("").sort().join("")
if(sortname1 === sortname2){
    console.log("Both names are anagram")
}
else{
    console.log("Names are not anagram")
}