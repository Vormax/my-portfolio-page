const themeButton = document.getElementById('button-theme');
const body = document.querySelector('body');
const buttonForm = document.getElementById('button-form');
const inputName = document.getElementById('input-name');
const inputEmail = document.getElementById('input-email');
const succesMessage = document.getElementById('success-message');





themeButton.addEventListener('click', function(){
    body.classList.toggle('dark-theme');

});
buttonForm.addEventListener('click', function(event)
{
    event.preventDefault();
    const Name = inputName.value;
    const message = ('Спасибо за ваше сообщение, '+ Name +'!');
    succesMessage.textContent = message;
    
    
    
   
    
    //console.log(inputName.value);
    //console.log(inputEmail.value);
    
});
