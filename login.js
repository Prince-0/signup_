async function signup(e){
    try{
        e.preventDefault();

        const loginDetails = {
            email : e.target.email.value,
            password : e.target.password.value
        }

        console.log(loginDetails);
        alert('signup success.');

    }
    catch(err){
        console.log(err);
        alert('signup failed.');
    }
}