//your JS code here. If required.
function alertreturn() {
	let fname = document.getElementsByName("fname")[0].value;
	let lname = document.getElementsByName("lname")[0].value;
	let number = document.getElementsByName("number")[0].value;
	let email = document.getElementsByName("email")[0].value;
	alert("First Name: " + fname + " Last Name: " + lname + " Phone Number: " + number + " Email ID: " + email);
}

document.getElementById("Submit").addEventListener("click",alertreturn);