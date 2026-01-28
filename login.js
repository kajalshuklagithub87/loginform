let form = document.querySelector(".submitfor");
     form.addEventListener("submit",(e)=>{
        e.preventDefault();

         let email = e.target.email.value;
          let password = e.target.password.value;

          if(email== "" || password==""){
             alert( "please fill it ")
          }
           if(password.length < 10){
             alert("Password must be at least 8 characters");
          }
           let specialChar = /[!@#$%^&*(),.?":{}|<>]/;
            if (!specialChar.test(password)) {
           alert("Password must contain at least one special character");
                 return;
                   }

             console.log(email,password);

           e.target.reset()


     })