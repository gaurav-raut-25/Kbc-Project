$(document).ready(()=>{
    $("#form_ctn").hide();
    $("#time_ctn").hide();
    $("#err_hob").hide("fade");
    $("#form_main").trigger("reset");
    var imgObj;
    genCaptcha();
    var hobby_count=1;
    setInterval(()=>{
        const date = new Date();
        let Hour = date.getHours();
        $("#clock").text(((parseInt((Hour%12)/10)==0)?("0"+(Hour%12)):(Hour%12))+":"+
                            ((parseInt(date.getMinutes()/10)==0)?("0"+date.getMinutes()):date.getMinutes())+":"+
                            ((parseInt(date.getSeconds()/10)==0)?("0"+date.getSeconds()):date.getSeconds()));
        $("#clock").append((Hour>12)?"PM":"AM");
        if(Hour>=5&&Hour<=10){
            $("#time_img").prop("src","img/morning.jpg");
            $("#time_msg").text("Good Morning");
        } else if(Hour>=11&&Hour<=16){
            $("#time_img").prop("src","img/afternoon.png");
            $("#time_msg").text("Good Afternoon");
        } else if(Hour>=17&&Hour<=20){
            $("#time_img").prop("src","img/evening.png");
            $("#time_msg").text("Good Evening");
        } else {
            $("#time_img").prop("src","img/night.png");
            $("#time_msg").text("Good Night");
        }
    },1000);
    $("#time_ctn").show("blind",6000,"swing");
    $("#form_ctn").show("fade",4000);
    
    $("#add_hobby_btn").click(function(){
        if(hobby_count<=3){
            hobby_count++;
            $("#ctn_hobby").append('<input type="text" class="hobbies" id="inp_hob'+hobby_count+'"><br>');        
            $(".hobbies").keyup(()=>{
                if(validateInp("hob")){
                    $("#err_hob").hide("fade");
                } else {
                    $("#err_hob").show("fade");
                }
                validateAll();
            });
            if(validateInp("hob")){
                $("#err_hob").hide("fade");
            } else {
                $("#err_hob").show("fade");
            }
            validateAll();
        } else {
            $(this).hide("fade");
        }
    });
    $("#photo_src").change(function(e){
        imgObj = e.target.files[0];
        $("#photo").prop("src",URL.createObjectURL(e.target.files[0]));
    });
    function genCaptcha(){
        let len = 4;
        let x = 0; let str = "";
        for(var i=0;i<len;i++){
            do {
                x = Math.floor(Math.random()*(126-33)+33)
            } while (x==34 || x==92);
            str += String.fromCharCode(x);
        }
        $("#captcha_dspl").val(str);
        if(validateInp("captcha")){
            $("#err_captcha").hide("fade");
        } else {
            $("#err_captcha").show("fade");
        }
        validateAll();
    }
    $("#captcha_reload").click(()=>genCaptcha())
    function validateKey(event, str){
        switch(str){
            case "name":
                return /[A-Za-z]/.test(event.key);
                break;
            case "age":
                return /^[0-9]{0,3}$/.test($("#inp_age").val()+event.key);
                break;
            case "mob":
                return /^[0-9]{0,10}$/.test($("#inp_mob").val()+event.key);
                break;
        }
    };
    $("#inp_name").keypress(function(e){
        return validateKey(e, "name");
    });
    $("#inp_age").keypress(function(e){
        return validateKey(e, "age");
    });
    $("#inp_mob").keypress(function(e){
        return validateKey(e, "mob");
    });
    function pwdStrength(){
        if($("#inp_pwd").val().length=0){
            $("#pwd_strength").text("");
        } else if($("#inp_pwd").val().length<=5){
            $("#pwd_strength").text("Weak Password");
            $("#pwd_strength").css("color","red");
        } else if($("#inp_pwd").val().length<=8){
            $("#pwd_strength").text("Good Password");
            $("#pwd_strength").css("color","blue");
        } else {
            $("#pwd_strength").text("Strong Password");
            $("#pwd_strength").css("color","green");
        }
    }
    function validateInp(str){
        switch(str){
            case "name":
                if(/^...+$/.test($("#inp_name").val())){
                    return true;
                } else {
                    return false;
                }
                break;
            case "age":
                if(parseInt($("#inp_age").val())>=13){
                    return true;
                } else {
                    return false;
                }
                break;
            case "email":
                if(/^[A-Za-z][A-Za-z0-9.]+@[A-Za-z0-9]+[.][A-Za-z0-9]+$/.test($("#inp_email").val())){
                    return true;
                } else {
                    return false;
                }
                break;
            case "pwd":
                if(/[A-Z]+/.test($("#inp_pwd").val())){
                    $("#pwd_err_msg_uppr").hide("fade");
                } else {
                    $("#pwd_err_msg_uppr").show("fade");
                }
                if(/[a-z]+/.test($("#inp_pwd").val())){
                    $("#pwd_err_msg_lowr").hide("fade");
                } else {
                    $("#pwd_err_msg_lowr").show("fade");
                }if(/[0-9]+/.test($("#inp_pwd").val())){
                    $("#pwd_err_msg_num").hide("fade");
                } else {
                    $("#pwd_err_msg_num").show("fade");
                }
                if(/[!@#$%^&*()_+,./?-]+/.test($("#inp_pwd").val())){
                    $("#pwd_err_msg_spec").hide("fade");
                } else {
                    $("#pwd_err_msg_spec").show("fade");
                }
                if(/[A-Z]+/.test($("#inp_pwd").val()) && /[a-z]+/.test($("#inp_pwd").val()) && /[0-9]+/.test($("#inp_pwd").val()) && /[!@#$%^&*()_+-=,.?]+/.test($("#inp_pwd").val())){
                    return true;
                } else {
                    return false;
                }
                break;
            case "mob":
                if(/^[0-9]{10}$/.test($("#inp_mob").val())){
                    return true;
                } else {
                    return false;
                }
                break;
            case "dob":
                const date = new Date();
                var year = parseInt($("#inp_dob").val().substr(0,4));
                var month = parseInt($("#inp_dob").val().substr(5,7));
                var day = parseInt($("#inp_dob").val().substr(8,10));
                var curYear = date.getFullYear();
                var curMonth = date.getMonth()+1;
                var curDay = date.getDate();
                if((parseInt($("#inp_age").val())+year)==curYear || (parseInt($("#inp_age").val())+year+1)==curYear){
                    if((parseInt($("#inp_age").val())+year)==curYear){
                        if(month<curMonth){
                            return true;
                        } else if(month==curMonth){
                            if(day<=curDay){
                                return true;
                            } else {
                                return false;
                            }
                        } else {
                            return false;
                        }
                    } else {
                        if(month>curMonth){
                            return true;
                        } else if(month==curMonth){
                            if(day>=curDay){
                                return true;
                            } else {
                                return false;
                            }
                        } else {
                            return false;
                        }
                    }
                } else {
                    return false;
                }
                break;
            case "tob":
                if(validateInp("dob")){
                    const date = new Date();
                    var year = parseInt($("#inp_dob").val().substr(0,4));
                    var month = parseInt($("#inp_dob").val().substr(5,7));
                    var day = parseInt($("#inp_dob").val().substr(8,10));
                    var curYear = date.getFullYear();
                    var curMonth = date.getMonth()+1;
                    var curDay = date.getDate();
                    if((parseInt($("#inp_age").val())+year)==curYear){
                        if(month==curMonth && day==curDay){
                            if(parseInt($("#inp_tob").val().substr(0,2))<date.getHours()){
                                return true;
                            } else if(parseInt($("#inp_tob").val().substr(0,2))==date.getHours()){
                                if(parseInt($("#inp_tob").val().substr(3,4))<date.getMinutes()){
                                    return true;
                                } else {
                                    return false;
                                }
                            } else {
                                return false;
                            }
                        } else {
                            return true;
                        }
                    } else {
                        if(month==curMonth && day==curDay){
                            if(parseInt($("#inp_tob").val().substr(0,2))>date.getHours()){
                                return true;
                            } else if(parseInt($("#inp_tob").val().substr(0,2))==date.getHours()){
                                if(parseInt($("#inp_tob").val().substr(3,4))>date.getMinutes()){
                                    return true;
                                } else {
                                    return false;
                                }
                            } else {
                                return false;
                            }
                        } else {
                            return true;
                        }
                    }
                } else {
                    return false;
                }
                break;
            case "captcha":
                if($("#inp_captcha").val()==$("#captcha_dspl").val()){
                    return true;
                } else {
                    return false;
                }
                break;
            case "file":
                if($("#photo_src").val()!=""){
                    return true;
                } else {
                    return false;
                }
                break;
            case "gend":
                let flag = false;
                const radio_btns = Array.from($("input[type=radio]"));
                radio_btns.forEach(btn =>{
                    if(btn.checked){
                        flag = true;
                    }
                });
                if(flag){
                    return true;
                } else {
                    return false;
                }
                break;
            case "hob":
                if(!$("#chk_hob").prop("checked")){
                    return true;
                }
                let hobflag = true;
                for(var i=1;i<=hobby_count;i++){
                    if(!/.+/.test($("#inp_hob"+i+"").val())){
                        hobflag = false;
                    }
                }
                if(hobflag){
                    return true;
                } else {
                    return false;
                }
                break;
        }
    };
    function validateAll(){
        $("#sub_btn").prop("disabled",true);
        $("#err_msg").show("fade");
        if(!validateInp("name")){
            return false;
        }
        if(!validateInp("age")){
            return false;
        }
        if(!validateInp("email")){
            return false;
        }
        if(!validateInp("pwd")){
            return false;
        }
        if(!validateInp("mob")){
            return false;
        }
        if(!validateInp("dob")){
            return false;
        }
        if(!validateInp("tob")){
            return false;
        }
        if(!validateInp("captcha")){
            return false;
        }
        if(!validateInp("file")){
            return false;
        }
        if(!validateInp("gend")){
            return false;
        }
        if(!validateInp("hob")){
            return false;
        }
        $("#err_msg").hide("fade");
        $("#sub_btn").prop("disabled",false);
        return true;
    }
    $("#inp_name").keyup(()=>{
        if(validateInp("name")){
            $("#err_name").hide("fade");
        } else {
            $("#err_name").show("fade");
        }
        validateAll();
    });
    $("#inp_age").keyup(()=>{
        if(validateInp("age")){
            $("#err_age").hide("fade");
        } else {
            $("#err_age").show("fade");
        }
        if(validateInp("dob")){
            $("#err_dob").hide("fade");
        } else {
            $("#err_dob").show("fade");
        }
        if(validateInp("tob")){
            $("#err_tob").hide("fade");
        } else {
            $("#err_tob").show("fade");
        }
        validateAll();
    });
    $("#inp_email").keyup(()=>{
        if(validateInp("email")){
            $("#err_email").hide("fade");
        } else {
            $("#err_email").show("fade");
        }
        validateAll();
    });
    $("#inp_pwd").keyup(()=>{
        if(validateInp("pwd")){
            $("#err_pwd").hide("fade");
        } else {
            $("#err_pwd").show("fade");
        }
        pwdStrength();
        validateAll();
    });
    $("#inp_mob").keyup(()=>{
        if(validateInp("mob")){
            $("#err_mob").hide("fade");
        } else {
            $("#err_mob").show("fade");
        }
        validateAll();
    });
    $("#inp_dob").change(()=>{
        if(validateInp("dob")){
            $("#err_dob").hide("fade");
        } else {
            $("#err_dob").show("fade");
        }
        if(validateInp("tob")){
            $("#err_tob").hide("fade");
        } else {
            $("#err_tob").show("fade");
        }
        validateAll();
    });
    $("#inp_tob").change(()=>{
        if(validateInp("tob")){
            $("#err_tob").hide("fade");
        } else {
            $("#err_tob").show("fade");
        }
        validateAll();
    });
    $("#inp_captcha").keyup(()=>{
        if(validateInp("captcha")){
            $("#err_captcha").hide("fade");
        } else {
            $("#err_captcha").show("fade");
        }
        validateAll();
    });
    $("#photo_src").change(()=>{
        if(validateInp("file")){
            $("#err_file").hide("fade");
        } else {
            $("#err_file").show("fade");
        }
        validateAll();
    });
    $("input[type=radio]").click(()=>{
        if(validateInp("gend")){
            $("#err_gend").hide("fade");
        } else {
            $("#err_gend").show("fade");
        }
        validateAll();
    });
    $(".hobbies").keyup(()=>{
        if(validateInp("hob")){
            $("#err_hob").hide("fade");
        } else {
            $("#err_hob").show("fade");
        }
        validateAll();
    });
    $("#chk_hob").click(()=>{
        if($("#chk_hob").prop("checked")){
            $("#add_hobby_btn").prop("disabled",false);
            Array.from($(".hobbies")).forEach(hobby=>{
                hobby.disabled = false;
            })
        } else {
            $("#add_hobby_btn").prop("disabled",true);
            Array.from($(".hobbies")).forEach(hobby=>{
                hobby.disabled = true;
            })
        }
        if(validateInp("hob")){
            $("#err_hob").hide("fade");
        } else {
            $("#err_hob").show("fade");
        }
        validateAll();
    });
    $("#sub_btn").click(function(){
        sessionStorage.setItem("userName", $("#inp_name").val());
        sessionStorage.setItem("userImg", imgObj);
    })
});