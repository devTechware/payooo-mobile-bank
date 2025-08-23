document.getElementById("login")
        .addEventListener("click", (event) => {
          event.preventDefault();
          const mobileNumber = "01742078999";
          const pinNumber = "9876";
          const mobileNumberElement = document.getElementById("mobile-number").value;
          const pinNumberElement = document.getElementById("pin-number").value;
          if(mobileNumber === mobileNumberElement && pinNumber === pinNumberElement) {
            window.location.href = "./main.html";
          } else {
            const errorMessage = document.getElementById("error-message");
            errorMessage.innerText = "** Invalid Credentials **";
            errorMessage.classList.add("text-red-500", "text-center");
            //document.getElementById("login-form").appendChild(errorMessage);
            //const parentElement = document.getElementById("login-form");
            //parentElement.insertBefore(errorMessage, parentElement.firstChild);
          }
        })