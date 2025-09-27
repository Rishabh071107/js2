let fame = prompt("Enter the username:");
let pass = prompt("Enter the password:");


if(fame == "library" && pass=="123"){
    let get = confirm("Do you want to borrow a book");




if(get){
    let fin = prompt("Which category do you want: 1=fiction 2=science 3=history");


switch(fin){
    case "1":
    alert("You selected fiction");
    break;

    case "2":
    alert("You selected science");
    break;

    case "3":
        alert("You selected history");
        break;

    default:
        alert("invalid category");
}}else{
    alert("Maybe next time! goodbye!");
}


} else{
    alert("Invalid login!");
}
