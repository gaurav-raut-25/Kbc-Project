class Question{
    constructor(question, correct, options){
        this.question = question;
        this.correct = correct;
        this.options = options;
    }
}
class QuestionBank{
    questionArr_Easy = [new Question("What is the capital of France?", "Paris", ["Berlin", "Madrid", "Paris", "Rome"]),
                    new Question("Which planet is known as the 'Red Planet'?", "Mars", ["Venus", "Mars", "Jupiter", "Saturn"]),
                    new Question("What is the chemical symbol for gold?", "Au", ["Ag", "Au", "Fe", "Pb"]),
                    new Question("Which gas do plants absorb during photosynthesis?", "Carbon dioxide", ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"]),
                    new Question("What is the value of π (pi) approximately?", "3.14", ["2.14", "3.16", "3.14", "4.13"]),
                    new Question("What is the square root of 64?", "8", ["6", "7", "8", "9"]),
                    new Question("Choose the correct synonym for 'happy'.", "Joyful", ["Sad", "Angry", "Joyful", "Tired"]),
                    new Question("Which of these is a conjunction?", "And", ["Run", "And", "Beautiful", "Quickly"]),
                    new Question("Who was the first President of the United States?", "George Washington", ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"]),
                    new Question("In which year did World War II end?", "1945", ["1943", "1945", "1950", "1939"]),
                    new Question("What is the largest mammal on Earth?", "Blue whale", ["Elephant", "Blue whale", "Giraffe", "Polar bear"]),
                    new Question("How many continents are there on Earth?", "7", ["5", "6", "7", "8"]),
                    new Question("Which gas is most abundant in Earth's atmosphere?", "Nitrogen", ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"]),
                    new Question("What is the main component of the Sun?", "Hydrogen", ["Helium", "Oxygen", "Hydrogen", "Carbon"]),
                    new Question("Who painted the Mona Lisa?", "Leonardo da Vinci", ["Pablo Picasso", "Vincent van Gogh", "Leonardo da Vinci", "Michelangelo"]),
                    new Question("What is the capital of Japan?", "Tokyo", ["Osaka", "Kyoto", "Tokyo", "Seoul"]),
                    new Question("Which animal is known as the 'King of the Jungle'?", "Lion", ["Tiger", "Lion", "Elephant", "Gorilla"]),
                    new Question("How many colors are in a rainbow?", "7", ["5", "6", "7", "8"]),
                    new Question("What is the largest ocean on Earth?", "Pacific", ["Atlantic", "Indian", "Pacific", "Arctic"]),
                    new Question("Which country is home to the kangaroo?", "Australia", ["Brazil", "South Africa", "Australia", "New Zealand"]),
                    new Question("What is the tallest mountain in the world?", "Mount Everest", ["K2", "Mount Kilimanjaro", "Mount Everest", "Denali"]),
                    new Question("Which planet is closest to the Sun?", "Mercury", ["Venus", "Earth", "Mercury", "Mars"]),
                    new Question("What is the currency of the United Kingdom?", "Pound Sterling", ["Euro", "Dollar", "Pound Sterling", "Yen"]),
                    new Question("Which language is spoken in Brazil?", "Portuguese", ["Spanish", "Portuguese", "French", "English"]),
                    new Question("How many sides does a triangle have?", "3", ["2", "3", "4", "5"]),
                    new Question("What is the largest continent by area?", "Asia", ["Africa", "North America", "Europe", "Asia"]),
                    new Question("Which fruit is known as the 'king of fruits'?", "Durian", ["Mango", "Durian", "Pineapple", "Banana"]),
                    new Question("What is the capital of Canada?", "Ottawa", ["Toronto", "Vancouver", "Montreal", "Ottawa"]),
                    new Question("Which planet has the most moons?", "Jupiter", ["Saturn", "Jupiter", "Uranus", "Neptune"]),
                    new Question("What is the largest desert in the world?", "Sahara", ["Gobi", "Sahara", "Arabian", "Antarctic"])
                    ]
    questionArr_Med = [new Question("Which element has the atomic number 79?", "Gold", ["Silver", "Platinum", "Gold", "Mercury"]),
                    new Question("In which organ of the human body is insulin produced?", "Pancreas", ["Liver", "Pancreas", "Kidney", "Heart"]),
                    new Question("What is the hardest natural substance on Earth?", "Diamond", ["Quartz", "Diamond", "Topaz", "Ruby"]),
                    new Question("Which country is home to the kangaroo?", "Australia", ["Brazil", "South Africa", "Australia", "India"]),
                    new Question("Who wrote 'Romeo and Juliet'?", "William Shakespeare", ["Charles Dickens", "Jane Austen", "William Shakespeare", "Mark Twain"]),
                    new Question("What is the speed of light in a vacuum (approximately)?", "299,792 km/s", ["150,000 km/s", "299,792 km/s", "450,300 km/s", "1 million km/s"]),
                    new Question("Which philosopher said, 'I think, therefore I am'?", "René Descartes", ["Socrates", "Aristotle", "René Descartes", "Friedrich Nietzsche"]),
                    new Question("In computer science, what does 'HTTP' stand for?", "HyperText Transfer Protocol", ["High-Tech Text Protocol", "HyperText Transfer Protocol", "Home Tool Transfer Process", "Hyperlink Text Technology Protocol"]),
                    new Question("Which ancient civilization built the Machu Picchu complex?", "Inca", ["Aztec", "Maya", "Inca", "Egyptian"]),
                    new Question("What is the largest organ in the human body?", "Skin", ["Liver", "Brain", "Skin", "Heart"]),
                    new Question("Which element has the chemical symbol 'Na'?", "Sodium", ["Nickel", "Sodium", "Nitrogen", "Neon"]),
                    new Question("What is the largest bone in the human body?", "Femur", ["Humerus", "Tibia", "Femur", "Pelvis"]),
                    new Question("Which country invented tea?", "China", ["India", "China", "Japan", "England"]),
                    new Question("What is the longest river in the world?", "Nile", ["Amazon", "Nile", "Yangtze", "Mississippi"]),
                    new Question("Which artist painted 'The Starry Night'?", "Van Gogh", ["Picasso", "Van Gogh", "Monet", "Da Vinci"]),
                    new Question("What is the smallest prime number?", "2", ["1", "2", "3", "5"]),
                    new Question("Which planet has the Great Red Spot?", "Jupiter", ["Mars", "Jupiter", "Saturn", "Neptune"]),
                    new Question("What is the capital of Australia?", "Canberra", ["Sydney", "Melbourne", "Canberra", "Brisbane"]),
                    new Question("Which country has the most time zones?", "France", ["Russia", "USA", "France", "UK"]),
                    new Question("What is the largest species of shark?", "Whale shark", ["Great white", "Whale shark", "Tiger shark", "Hammerhead"]),
                    new Question("Which blood type is the universal donor?", "O negative", ["A positive", "B negative", "O negative", "AB positive"]),
                    new Question("What is the hardest natural substance on Earth?", "Diamond", ["Quartz", "Topaz", "Diamond", "Ruby"]),
                    new Question("Which country is both an island and a continent?", "Australia", ["Greenland", "Madagascar", "Australia", "Iceland"]),
                    new Question("What is the most spoken language in the world?", "Mandarin Chinese", ["English", "Spanish", "Hindi", "Mandarin Chinese"]),
                    new Question("Which planet is known as the 'Morning Star'?", "Venus", ["Mercury", "Venus", "Mars", "Jupiter"]),
                    new Question("What is the only metal that is liquid at room temperature?", "Mercury", ["Gallium", "Mercury", "Bromine", "Cesium"]),
                    new Question("Which country has the most islands?", "Sweden", ["Canada", "Sweden", "Indonesia", "Philippines"]),
                    new Question("What is the only letter not appearing in any US state name?", "Q", ["J", "Q", "X", "Z"]),
                    new Question("Which planet rotates on its side?", "Uranus", ["Venus", "Uranus", "Pluto", "Neptune"]),
                    new Question("What is the only even prime number?", "2", ["0", "2", "4", "6"]),
                    new Question("Which element has the highest melting point?", "Tungsten", ["Titanium", "Tungsten", "Platinum", "Iridium"]),
                    new Question("What is the largest internal organ in the human body?", "Liver", ["Brain", "Heart", "Liver", "Lungs"]),
                    new Question("Which country has the longest coastline?", "Canada", ["Russia", "Canada", "Australia", "USA"]),
                    new Question("What is the only mammal capable of true flight?", "Bat", ["Flying squirrel", "Bat", "Colugo", "Penguin"]),
                    new Question("Which planet has the most volcanic activity?", "Venus", ["Mars", "Venus", "Jupiter's moon Io", "Earth"]),
                    new Question("What is the most abundant gas in Earth's atmosphere?", "Nitrogen", ["Oxygen", "Carbon dioxide", "Nitrogen", "Argon"]),
                    new Question("Which country has the most pyramids?", "Sudan", ["Egypt", "Mexico", "Sudan", "Peru"]),
                    new Question("What is the only US state with a one-syllable name?", "Maine", ["Utah", "Ohio", "Maine", "Texas"]),
                    new Question("Which planet has the shortest day?", "Jupiter", ["Mercury", "Venus", "Jupiter", "Mars"]),
                    new Question("What is the deepest point in Earth's oceans?", "Challenger Deep", ["Puerto Rico Trench", "Java Trench", "Challenger Deep", "Tonga Trench"])
                    ]
    questionArr_Hard = [new Question("Which mathematician formulated the theory of general relativity?", "Albert Einstein", ["Isaac Newton", "Stephen Hawking", "Albert Einstein", "Galileo Galilei"]),
                    new Question("What is the only even prime number?", "2", ["1", "2", "3", "4"]),
                    new Question("In quantum mechanics, what does 'Schrödinger's cat' illustrate?", "Superposition", ["Entanglement", "Superposition", "Tunneling", "Wave-particle duality"]),
                    new Question("Which language has the most native speakers in the world?", "Mandarin Chinese", ["English", "Hindi", "Spanish", "Mandarin Chinese"]),
                    new Question("What is the smallest country in the world by land area?", "Vatican City", ["Monaco", "Nauru", "Vatican City", "San Marino"]),
                    new Question("What is the only country in the world that spans an entire continent?", "Australia", ["Russia", "Australia", "Canada", "United States"]),
                    new Question("Which scientist was awarded both a Nobel Prize in Physics (1921) and a Nobel Prize in Chemistry (separately, but no one has done it since)?", "Marie Curie", ["Albert Einstein", "Niels Bohr", "Marie Curie", "Linus Pauling"]),
                    new Question("What is the only letter that does not appear in any U.S. state name?", "Q", ["J", "Q", "X", "Z"]),
                    new Question("Which two elements are liquid at room temperature and standard pressure?", "Mercury and Bromine", ["Gallium and Mercury", "Mercury and Bromine", "Sodium and Potassium", "Francium and Cesium"]),
                    new Question("What is the only planet in our solar system that rotates clockwise (retrograde rotation)?", "Venus", ["Uranus", "Venus", "Pluto", "Mars"]),
                    new Question("Which mathematician proved that there are infinitely many prime numbers?", "Euclid", ["Pythagoras", "Euclid", "Archimedes", "Euler"]),
                    new Question("What is the only country whose name is an anagram of its capital?", "Djibouti", ["Panama", "Djibouti", "Andorra", "Luxembourg"]),
                    new Question("Which element has the highest atomic number that is naturally occurring?", "Uranium", ["Plutonium", "Uranium", "Thorium", "Radium"]),
                    new Question("What is the only US state that borders only one other state?", "Maine", ["Alaska", "Hawaii", "Maine", "Rhode Island"]),
                    new Question("Which planet has the longest year (orbital period)?", "Neptune", ["Uranus", "Pluto", "Neptune", "Saturn"]),
                    new Question("What is the only continent without reptiles or snakes?", "Antarctica", ["Australia", "Antarctica", "Europe", "Greenland"]),
                    new Question("Which country has the most official languages?", "Zimbabwe", ["India", "South Africa", "Zimbabwe", "Bolivia"]),
                    new Question("What is the only bone not connected to another bone in the human body?", "Hyoid", ["Coccyx", "Hyoid", "Patella", "Scapula"]),
                    new Question("Which planet has the most extreme seasons?", "Uranus", ["Mars", "Uranus", "Mercury", "Pluto"]),
                    new Question("What is the only mammal that cannot jump?", "Elephant", ["Sloth", "Elephant", "Rhino", "Hippo"]),
                    new Question("What is the only element that can't be solidified at standard pressure, no matter how cold it gets?", "Helium", ["Hydrogen", "Neon", "Helium", "Oxygen"]),
                    new Question("Which quantum phenomenon allows particles to pass through barriers they classically shouldn't?", "Quantum tunneling", ["Quantum entanglement", "Quantum tunneling", "Wave-particle duality", "Superposition"]),
                    new Question("What is the theoretical temperature at which all molecular motion stops?", "Absolute zero", ["Zero-point energy", "Absolute zero", "Planck temperature", "Bose-Einstein condensate"]),
                    new Question("What is the smallest number that can be expressed as the sum of two cubes in two different ways?", "1729", ["91", "728", "1729", "4104"]),
                    new Question("Which unsolved math problem offers a $1M prize and asks if P=NP?", "P vs NP Problem", ["Riemann Hypothesis", "P vs NP Problem", "Collatz Conjecture", "Hodge Conjecture"]),
                    new Question("What is the only integer equal to the sum of its digits multiplied by their product?", "135", ["123", "135", "144", "153"]),
                    new Question("Which country has the most time zones (including overseas territories)?", "France", ["Russia", "USA", "France", "UK"]),
                    new Question("What is the only continent without any deserts?", "Europe", ["Antarctica", "South America", "Europe", "Australia"]),
                    new Question("Which ancient civilization invented the concept of zero?", "Mayans", ["Egyptians", "Mayans", "Babylonians", "Indians"]),
                    new Question("What is the only known animal that can photosynthesize like a plant?", "Elysia chlorotica (sea slug)", ["Green frog", "Elysia chlorotica (sea slug)", "Photosynthetic jellyfish", "Algae-eating turtle"]),
                    new Question("Which organ produces the hormone melatonin?", "Pineal gland", ["Pituitary gland", "Thyroid", "Pineal gland", "Adrenal gland"]),
                    new Question("What is the only mammal capable of sustained flight?", "Bat", ["Flying squirrel", "Bat", "Colugo", "Penguin"]),
                    new Question("What is the name of the supermassive black hole at the center of our galaxy?", "Sagittarius A*", ["Cygnus X-1", "Sagittarius A*", "Messier 87", "Andromeda Core"]),
                    new Question("Which planet has the shortest day (rotation period)?", "Jupiter", ["Mercury", "Venus", "Jupiter", "Saturn"]),
                    new Question("What is the only moon in the solar system with a substantial atmosphere?", "Titan", ["Europa", "Titan", "Ganymede", "Io"]),
                    new Question("What is the only English word that ends with '-mt'?", "Dreamt", ["Attempt", "Dreamt", "Prompt", "Exempt"]),
                    new Question("Which language has the most words (estimated 500,000+)?", "English", ["Arabic", "Chinese", "English", "Russian"]),
                    new Question("What is the longest word in English with all letters in alphabetical order?", "Aegilops", ["Almost", "Aegilops", "Begins", "Ghostly"]),
                    new Question("What is the only US state without a straight line in its border?", "Hawaii", ["Maine", "Hawaii", "Florida", "Texas"]),
                    new Question("Which country's flag is the only one to feature a firearm?", "Mozambique", ["Switzerland", "Mozambique", "Guatemala", "Angola"])
                    ]
    getQuestion(difficulty){
        let i = 0;
        let obj;
        switch(difficulty){
            case 0:
                i = Math.floor(Math.random()*this.questionArr_Easy.length);
                obj = this.questionArr_Easy[i];
                this.questionArr_Easy.splice(i,1);
                break;
            case 1:
                i = Math.floor(Math.random()*this.questionArr_Med.length);
                obj = this.questionArr_Med[i];
                this.questionArr_Med.splice(i,1);
                break;
            default:
                i = Math.floor(Math.random()*this.questionArr_Hard.length);
                obj = this.questionArr_Hard[i];
                this.questionArr_Hard.splice(i,1);
                break;
        }
        return obj;
    }
}

$(document).ready(()=>{
    document.getElementById("clock_ticking").loop = true;
    document.getElementById("ambient").loop = true;
    const questObj = new QuestionBank();
    var questInst;
    $("#form_tos").trigger("reset");
    $("#ctn_audience_poll").hide();
    $("#ctn_expert_adv").hide();
    $("#ctn_lifelines").hide();
    $("#host").hide();
    $("#ctn_dspl").hide();
    $("#ctn_prize_pool").hide();
    $("#ctn_quit").hide();
    $("#ctn_next").hide();
    $("#ctn_timer").hide();
    $("#status").hide();
    var deg = 0;
    var stage = 0;
    setInterval(function(){
        deg = (deg + 3)%360;
        $("#spinning_img").css("transform","rotate("+deg+"deg)")
    }, 7);
    $("#start_btn").click(function(e){
        if($("#tos_consent").prop("checked")){
            e.preventDefault();
            document.getElementById("intro").play();
            $("ol").hide("fade");
            $("#ctn_img").animate({
                right: "-10%",
                top:"100%",
            })
            $("#start_btn").hide("puff");
            $("#quit_btn").hide("puff");
            $("#spinning_img").animate({
                top: "10%",
                right: "40%"
            },1000)
            setTimeout(()=>{
                $("#fade_gradient").hide();
                $("#host").animate({top : "50rem"});
                $("#ctn_dspl").animate({opacity : "0%"});
                $("#ctn_timer").animate({opacity : "0%"},2000);
                $("#ctn_quit").animate({opacity : "0%"},2000);
                $("#ctn_next").animate({opacity : "0%"},2000);
                $("#ctn_prize_pool").animate({height: "show"},1800);
                $("#ctn_dspl").animate({top: "show", opacity:"100%"},1500);
                $("#host").show("");
                $("#host").animate({top : "-50rem"},1700);
                $("#ctn_quit").animate({height : "show", opacity:"100%"},2000);
                $("#ctn_next").animate({height : "show", opacity:"100%"},2000);
                $("#ctn_timer").animate({height : "show", opacity:"100%"},2000);
                setTimeout(()=>{$("#status").show("fade");},3000)

                $("#ctn_quit").click(()=>{
                    $("#ctn_lifelines").animate({width: "hide"},1000);
                    $("#ctn_prize_pool").animate({height: "hide"},800);
                    $("#ctn_audience_poll").animate({opacity : "0%"},2000);
                    $("#host").animate({top : "70rem"},1700);
                    $("#ctn_dspl").animate({height: "hide"},500);
                    $("#ctn_quit").animate({height : "hide" , opacity : "0%"},2000);
                    $("#ctn_next").animate({height : "hide" , opacity : "0%"},2000);
                    $("#ctn_timer").animate({height : "hide" , opacity : "0%"},2000);
                    $("#status").hide("fade");
                    $("#spinning_img").animate({
                        top: "-100%",
                        right: "40%"
                    },1000)
                    setTimeout(function(){
                        window.location.href = "main.html";
                    },2000)
                })
            },1400);

        }
        return false;
    });
    document.getElementById("ctn_next").addEventListener("click",advance);
    $("ol").hide();
    $("ol").show("fade");
    $("#ctn_img").animate({
        right: "-10%"
    })
    function advance(){
        document.getElementById("next_question").play();
        $("#ctn_lifelines").animate({width: "show"},1000);
        document.getElementById("ctn_next").removeEventListener("click",advance);
        $("#ctn_next").text("Next");
        $("#ctn_next").animate({height : "hide"},2000);
        stage++;
        $("#question").animate({height : "hide"},2000);
        $("#opt1").animate({height : "hide"},2000);
        $("#opt2").animate({height : "hide"},2000);
        $("#opt3").animate({height : "hide"},2000);
        $("#opt4").animate({height : "hide"},2000);
        $("#timer").animate({height : "hide"},1000);
        $("#q_no").animate({height : "hide"},1000);
        $("#prize_amt").animate({height : "hide"},1000);
        $("#ctn_audience_poll").animate({opacity : "0%"},2000);
        $("#ctn_expert_adv").animate({opacity : "0%"},2000);
        if(stage<=6){
            questInst = questObj.getQuestion(0);
        } else if(stage<=12){
            questInst = questObj.getQuestion(1);
        } else {
            questInst = questObj.getQuestion(2);
        }
        $("#prize_id_"+stage).addClass("cur_prize");
        setTimeout(function(){
            document.getElementById("ambient").play();
            $("#question").text(questInst.question);
            $("#opt1").removeClass("correct_opt");
            $("#opt2").removeClass("correct_opt");
            $("#opt3").removeClass("correct_opt");
            $("#opt4").removeClass("correct_opt");
            $("#opt1").text(questInst.options[0]);
            $("#opt2").text(questInst.options[1]);
            $("#opt4").text(questInst.options[2]);
            $("#opt3").text(questInst.options[3]);
            $("#q_no").text(stage);
            $("#prize_amt").text($("#prize_id_"+(stage-1)).text());
            $("#opt_correct").text(questInst.correct);
            $("#q_no").animate({height : "show"},1000);
            $("#prize_amt").animate({height : "show"},1000);
            $("#question").animate({height : "show"},1000);
            $("#opt1").animate({height : "show"},1000);
            $("#opt2").animate({height : "show"},1000);
            $("#opt3").animate({height : "show"},1000);
            $("#opt4").animate({height : "show"},1000);
            setTimeout(startClock,100);
            if(stage<12){$("#timer").animate({height : "show"},1000);}
            document.getElementById("opt1").addEventListener("click",check1);
            document.getElementById("opt2").addEventListener("click",check2);
            document.getElementById("opt3").addEventListener("click",check3);
            document.getElementById("opt4").addEventListener("click",check4);
        },2000)
    }
    function check1(){
        if($("#opt1").text()==$("#opt_correct").text()){$("#opt1").addClass("correct_opt");passed();}else{failed();}
    }
    function check2(){
        if($("#opt2").text()==$("#opt_correct").text()){$("#opt2").addClass("correct_opt");passed();}else{failed();}
    }
    function check3(){
        if($("#opt3").text()==$("#opt_correct").text()){$("#opt3").addClass("correct_opt");passed();}else{failed();}
    }
    function check4(){
        if($("#opt4").text()==$("#opt_correct").text()){$("#opt4").addClass("correct_opt");passed();}else{failed();}
    }
    var clock = 0;
    function startClock(){
        if(stage<6){
            clock = 45;
            document.getElementById("clock_ticking").play();
        } else if(stage<12){
            clock = 60;
            document.getElementById("clock_ticking").play();
        } else {
            return;
        }
        ClockID = setInterval(function(){
            if(clock<=0){
                failed("time");
                clearInterval(ClockID);
            }
            $("#timer").text(clock);
            clock--;
        },1000)
    }
    function passed(){
        document.getElementById("clock_ticking").pause();
        document.getElementById("ambient").pause();
        document.getElementById("ans_right").play();
        document.getElementById("opt1").removeEventListener("click",check1);
        document.getElementById("opt2").removeEventListener("click",check2);
        document.getElementById("opt3").removeEventListener("click",check3);
        document.getElementById("opt4").removeEventListener("click",check4);
        $("#prize_id_"+stage).removeClass("cur_prize");
        $("#prize_id_"+stage).addClass("com_prize");
        $("#timer").animate({height : "hide"},1000);
        $("#ctn_next").animate({height : "show"},2000);
        clearInterval(ClockID);
        if(stage==15){
            $("#ctn_lifelines").animate({width: "hide"},1000);
            $("#ctn_prize_pool").animate({height: "hide"},800);
            $("#ctn_audience_poll").animate({opacity : "0%"},2000);
            $("#ctn_expert_adv").animate({opacity : "0%"},2000);
            $("#status").hide("fade");
            $("#host").animate({top : "70rem"},1700);
            $("#ctn_dspl").animate({height: "hide"},500);
            $("#ctn_quit").animate({height : "hide"},2000)
            $("#ctn_next").animate({height : "hide"},2000)
            $("#ctn_timer").animate({height : "hide"},2000)
            $("#spinning_img").animate({
                top: "-100%",
                right: "40%"
            },1000)
            stage++;
            setTimeout(totalAmt,2000)
        }
        document.getElementById("ctn_next").addEventListener("click",advance);
    }
    function failed(reason){
        switch(reason){
            case "time":
                document.getElementById("timeout").play();
                break;
            default:
                document.getElementById("clock_ticking").pause();
                document.getElementById("ans_wrong").play();
                break;
        }
        document.getElementById("ambient").pause();
        $("#prize_id_"+stage).addClass("wrng_prize");
        clearInterval(ClockID);
        document.getElementById("opt1").removeEventListener("click",check1);
        document.getElementById("opt2").removeEventListener("click",check2);
        document.getElementById("opt3").removeEventListener("click",check3);
        document.getElementById("opt4").removeEventListener("click",check4);
        $("#ctn_lifelines").animate({width: "hide"},1000);
        $("#ctn_prize_pool").animate({height: "hide"},800);
        $("#ctn_audience_poll").animate({opacity : "0%"},2000);
        $("#ctn_expert_adv").animate({opacity : "0%"},2000);
        $("#status").hide("fade");
        $("#host").animate({top : "70rem"},1700);
        $("#ctn_dspl").animate({height: "hide"},500);
        $("#ctn_quit").animate({height : "hide"},2000)
        $("#ctn_next").animate({height : "hide"},2000)
        $("#ctn_timer").animate({height : "hide"},2000)
        $("#spinning_img").animate({
            top: "-100%",
            right: "40%"
        },1000)
        setTimeout(totalAmt,4000);
    }
    function totalAmt(){
        sessionStorage.setItem("userPrize",$("#prize_id_"+(stage-1)).text());
        window.location.href = "prize.html";
    }
    document.getElementById("lifeline_1").addEventListener("click", swapQuestion);
    function swapQuestion(){
        document.getElementById("lifeline_1").removeEventListener("click", swapQuestion);
        $("#ctn_lifeline_1").hide("fade");
        if(stage<=6){
            questInst = questObj.getQuestion(0);
        } else if(stage<=12){
            questInst = questObj.getQuestion(1);
        } else {
            questInst = questObj.getQuestion(2);
        }
        clearInterval(ClockID);
        $("#question").animate({height : "hide"},2000);
        $("#opt1").animate({height : "hide"},2000);
        $("#opt2").animate({height : "hide"},2000);
        $("#opt3").animate({height : "hide"},2000);
        $("#opt4").animate({height : "hide"},2000);
        $("#timer").animate({height : "hide"},1000);
        setTimeout(function(){
            $("#question").text(questInst.question);
            $("#opt1").text(questInst.options[0]);
            $("#opt2").text(questInst.options[1]);
            $("#opt4").text(questInst.options[2]);
            $("#opt3").text(questInst.options[3]);
            $("#opt_correct").text(questInst.correct);
            $("#question").animate({height : "show"},1000);
            $("#opt1").animate({height : "show"},1000);
            $("#opt2").animate({height : "show"},1000);
            $("#opt3").animate({height : "show"},1000);
            $("#opt4").animate({height : "show"},1000);
            setTimeout(startClock,100);
            $("#timer").animate({height : "show"},1000);
        },2000)
    }
    document.getElementById("lifeline_2").addEventListener("click", fiftyFifty);
    function fiftyFifty(){
        document.getElementById("lifeline_2").removeEventListener("click", swapQuestion);
        $("#ctn_lifeline_2").hide("fade");
        let rem = 0;
        let prev = 0;
        while(rem<2){
            let i = Math.floor(Math.random()*(4-1)+1);
            if($("#opt"+i).text()!=$("#opt_correct").text() && i!=prev){
                $("#opt"+i).text("");
                prev = i;
                rem++;
            }
        }
    }
    document.getElementById("lifeline_3").addEventListener("click", audiencePoll);
    function audiencePoll(){
        document.getElementById("lifeline_3").removeEventListener("click", swapQuestion);
        $("#ctn_lifeline_3").hide("fade");
        for(let i=1;i<5;i++){
            $("#poll_fill_"+i).css("height", (Math.floor(Math.random()*(70-10)+10))+"%");
        }
        switch($("#opt_correct").text()){
            case $("#opt1").text():
                $("#poll_fill_1").css("height", (Math.floor(Math.random()*(90-55)+55))+"%");
                break;
            case $("#opt2").text():
                $("#poll_fill_2").css("height", (Math.floor(Math.random()*(90-55)+55))+"%");
                break;
            case $("#opt3").text():
                $("#poll_fill_3").css("height", (Math.floor(Math.random()*(90-55)+55))+"%");
                break;
            case $("#opt4").text():
                $("#poll_fill_4").css("height", (Math.floor(Math.random()*(90-55)+55))+"%");
                break;
        }
        $("#ctn_audience_poll").animate({opacity : "0%"});
        $("#ctn_audience_poll").animate({height : "show", opacity : "100%"},2000);
    }
    document.getElementById("lifeline_4").addEventListener("click", expertAdvice);
    function expertAdvice(){
        document.getElementById("lifeline_4").removeEventListener("click", swapQuestion);
        $("#ctn_lifeline_4").hide("fade");
        if(Math.floor(Math.random()*(3-1)+1)%2==0){
            $("#expert_adv").text(Math.floor(Math.random()*(5-1)+1));
        } else {
            switch($("#opt_correct").text()){
            case $("#opt1").text():
                $("#expert_adv").text(1);
                break;
            case $("#opt2").text():
                $("#expert_adv").text(2);
                break;
            case $("#opt3").text():
                $("#expert_adv").text(3);
                break;
            case $("#opt4").text():
                $("#expert_adv").text(4);
                break;
            }
        }
        $("#ctn_expert_adv").animate({height : "show", opacity : "100%"},1000);
    }
});