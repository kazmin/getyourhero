$(document).ready(function(){

    $("#carousel").owlCarousel({
        items: 1,
        slideSpeed: 8000,
        stopOnHover: true,
        singleItem: true,
        autoPlay: true

    });


    var username = "soporte";
    var hostname = "getyourhero.com";
    var linktext = username + "@" + hostname ;

    $("#mail-wrapper").prepend("<a class='mail-to' href='" + "mail" + "to:" + username + "@" + hostname + "'>" + linktext + "</a>");


    $("#scrollTop").on("click",function(){
        $("html,body").animate({
            scrollTop:0
        },500);

    });

    var validate = true;
    var emailRegex = /^[a-zA-Z0-9.!#$%&’*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;
    var pcRegexp = "^([1-9]{2}|[0-9][1-9]|[1-9][0-9])[0-9]{3}$";
    var phoneRegexp = "^[9|6|7][0-9]{8}$";
    var pattPC = new RegExp(pcRegexp);
    var pattEmail = new RegExp(emailRegex);
    var pattPhone = new RegExp(phoneRegexp);
    var errorsObject = {

      name_required: "El nombre es necesario",
      phone_required: "El teléfono es necesario",
      email_required: "El email es necesario",
      company_required: "La empresa es necesaria",
      email_wrong: "El email es incorrecto",
      phone_wrong: "El teléfono es incorrecto",
      postCode_wrong: "Código postal inválido"

    };

    var messageError;


    $("#contactForm").on("submit", function(event){

      $('.error').remove();
      var name = $("#form_contactName").val();
      var phone = $("#form_contactPhone").val();
      var email = $("#form_contactEmail").val();
      var company = $("#form_contactCompany").val();
      var postalCode = $("#form_postalCode").val();

      if(name == ""){
        messageError = "<div class='error'>"+ errorsObject.name_required +"</div>";
        $("#form_contactName").parent().append(messageError);
        validate = false;
      }

      if(phone == ""){
        messageError = "<div class='error'>"+ errorsObject.phone_required +"</div>";
        $("#form_contactPhone").parent().append(messageError);
        validate = false;
      }else{
        if(!pattPhone.test(phone)){
          messageError = "<div class='error'>"+ errorsObject.phone_wrong +"</div>";
          $("#form_contactPhone").parent().append(messageError);
          validate = false;
        }
      }

      if(email == ""){
        messageError = "<div class='error error-mail'>"+ errorsObject.email_required +"</div>";
        $("#form_contactEmail").parent().append(messageError);
        validate = false;
      }else{

        if(!pattEmail.test(email)){

          messageError = "<div class='error'>"+ errorsObject.email_wrong +"</div>";
          $("#form_contactEmail").parent().append(messageError);
          validate = false;
        }
      }

      if(company == ""){
        messageError = "<div class='error'>"+ errorsObject.company_required +"</div>";
        $("#form_contactCompany").parent().append(messageError);
        validate = false;
      }

      if(postalCode == ""){
        messageError = "<div class='error'>"+ errorsObject.postCode_wrong +"</div>";
        $("#form_postalCode").parent().append(messageError);
        validate = false;
      }else{
        if(!pattPC.test(postalCode)){
          messageError = "<div class='error'>"+ errorsObject.postCode_wrong +"</div>";
          $("#form_postalCode").parent().append(messageError);
          validate = false;
        }
      }

      if(postalCode != "" && company != "" && email != "" && name != "" && postalCode != "" && pattEmail.test(email)
      && pattPC.test(postalCode) && pattPhone.test(phone)){
        validate = true;
      }


      if(validate){
        ga('send', 'pageview', '/generate-lead/');
        ga('send', 'event', 'form', 'submit', 'contact');
        $(this).load("controller.php",{
        contactName: name,
        contactEmail: email,
        contactPhone: phone,
        company: company,
        postalCode: postalCode});
      }

        return false;

    });

});