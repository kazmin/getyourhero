$(document).ready(function(){


      function setCookie(c_name,value,exdays) {
        var exdate=new Date();
        exdate.setDate(exdate.getDate() + exdays);
        var c_value=escape(value) + ((exdays==null) ? "" : "; expires="+exdate.toUTCString())+"; path=/";
        document.cookie=c_name + "=" + c_value;
      };

      function getCookie(name){
        var re = new RegExp(name + "=([^;]+)");
        var value = re.exec(document.cookie);
        return (value != null) ? unescape(value[1]) : null;
      }
      
      //console.log(getCookie("layer_cookies"));
      if(!getCookie("layer_cookies") || getCookie("layer_cookies") != "off")
        setCookie("layer_cookies","on",365);

      $(document).on("click","#cookies-action",function(e){
          e.preventDefault();
          setCookie("layer_cookies","off",365);
          $("#cookies-block").remove();

      });


});
