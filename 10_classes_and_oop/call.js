function setusername(username){
    this.username = username;

}

function setuserdetails(username, email, password){
    setusername.call(this, username);
    this.email = email;
    this.password = password;

}

const userdetails = new setuserdetails("john_doe", "john@example.com", "secure123");

console.log(userdetails);