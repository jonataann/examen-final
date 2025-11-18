    (function(){
      const form = document.getElementById('contact-form');
      form.addEventListener('submit', function(e){
        if(!form.checkValidity()){
          e.preventDefault();
          form.reportValidity();
        }
      });
    })();