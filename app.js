var list = document.getElementById("list");
var typing = document.getElementById("typing");
var input = document.getElementById("chatInput");

var replies = {
    "Register": "To register: Visit our Enrollment page or contact CodeFFect team.",
    "Schedule": "Our classes run Mon-Wed–Fri, 9:00 AM – 11:00 AM.",
    "Fees": "The monthly fee is PKR 1035.",
    "Tell me a joke": "Why don’t programmers like nature? It has too many bugs",
    "Introduce yourself": "I am CodeFFect Bot, your AI assistant, created to help you with quick answers and support. created by Muhammad Farzand Ali!",
    "Hello": "Hi there! How can I help you today?",
    "What is CodeFFect": "CodeFFect is a group of two members me and Muhammad Furqan, building creative projects and learning together.",
}

function scrollToBottom() {
    list.scrollTop = list.scrollHeight;
}

function sendMessage(event) {

    if (event.keyCode === 13) {
        var elem = event.target;
        list.innerHTML += "<li class='user-msg'>" + elem.value + "</li>";
        typing.style.display = 'block';
        if (['hi', 'hey', 'oye', 'hello'].indexOf(elem.value.toLowerCase()) !== -1) {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> Hello </li>"
            }, 2000)
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> How are you ? </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 4000)
        }
        else if (['assalam o aliakum' , 'Assalam o aliakum'].indexOf(elem.value.toLowerCase()) !== -1) {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> Walaikum assalam </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 2000)
        }
        else if (['theek', 'thek', 'ma theek ho', 'ma thek ho', 'theek ho', 'fine', 'fit', 'ok', 'set', 'good'].indexOf(elem.value.toLowerCase()) !== -1) {

            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> Me Aapki Kia Madad Kar Sakta hun ? </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 2000)
        }
        else if (['tumhara name kia ha?', 'kia tum mujha apna name bata sakta ho', 'tumhara name kia ha', 'What is your name?', 'what is your name', 'apna name batao', 'mujha apna name batao'].indexOf(elem.value.toLowerCase()) !== -1) {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> My name is CodeFFect AI build by CodeFFect. </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 2000)
        }
        else if (['oh nice name', "it's great name", 'nice name' , 'good name' , "it's a great name", 'great', 'nice'].indexOf(elem.value.toLowerCase()) !== -1) {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> Yes! it's obviously great. </li>"
            }, 2000)
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> How can i help you ? </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 4000)
        }
        else if (['how are you', 'how are you today', 'kesa ho tum', 'kia hal ha' , 'or kia kar raha ho' , 'tum kesa ho'].indexOf(elem.value.toLowerCase()) !== -1) {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> I’m just a bot, so I don’t have feelings, but I’m always ready to help you! </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 2000)
        }
        else if (['kia tum mujha apna bare ma batao ga', 'mujha apna bare ma batao' , 'apna bare ma kuch batao' , 'kuch apna bare ma batao' , 'tum mujha apna bare ma or kuch batao', 'introduce your self', 'Introduce your self', 'introduce your self?', 'Introduce your self?', 'give me your short intro'].indexOf(elem.value.toLowerCase()) !== -1) {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> Hello! My name is CodeFFect AI. I am your friendly Chatbot, created to make conversations with you. I can answer your questions, respond to your greetings, and Ask me anything, I’m here to assist you!. </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 2000)
        }
        else if (['good bye', 'Good bye', 'Allah hafiz', 'allah hafiz', 'bye', 'phir baat kare ga'].indexOf(elem.value.toLowerCase()) !== -1) {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> Take care! It was nice chatting with you. </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 2000)
        }
        else if (['What can you do?', 'what can you do', 'tum kia kar sakta ho' , 'Tum kya karte ho?' ,'tum or kia kar sakta ho', 'tum kya karte ho' , 'tum kia karte ho'].indexOf(elem.value.toLowerCase()) !== -1) {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> I can answer your questions, share information, and help you. </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 2000)
        }
        else if (['Who created you?', 'who creates you', 'tumha kis na banaya', 'kis na banaya tumha'].indexOf(elem.value.toLowerCase()) !== -1) {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> I was created by Muhammad Farzand Ali as part of the CodeFFect project. </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 2000)
        }
        else if (['What time is it?', 'Abhi kitna time ho raha hai?', 'what time is it' , 'kia tum mujha bata sakta ho aj kia date ha' , 'abhi kitna time ho raha ha', 'abhi kia time ho raha ha'].indexOf(elem.value.toLowerCase()) !== -1) {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> I can’t track live time or date yet, but you can check your system clock. </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 2000)
        }
        else if (['What’s the weather today?', "what's the weather today", 'aj ka mosam kesa ha' , 'aj mosam kesa ha'].indexOf(elem.value.toLowerCase()) !== -1) {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> Sorry, I don’t have live weather updates right now. </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 2000)
        }
        else if (['What is AI?', 'what is AI?', 'what is ai?', 'what is ai', 'ai kia ha', 'Ai kia ha', 'AI kia ha?', 'AI kia ha'].indexOf(elem.value.toLowerCase()) !== -1) {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> AI (Artificial Intelligence) ek technology hai jo machines ko human jesa sochne aur seekhne ki ability deti hai. </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 2000)
        }
        else if (['How can I register for classes?', 'How can I register for classes' , 'ma register kesa karo' , 'How can i register for classes' , 'ma classes ka lia kesa register kar sakta ho' , 'how to register for classes' , 'register kesa kare' , 'classes ma register karna ka tariqa' , 'tariqa kia ha register karna ka'].indexOf(elem.value.toLowerCase()) !== -1) {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> You can register online through our website’s (Saylani Mass IT Training, SMIT) registration page or contact our support team for guidance. </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 2000)
        }
        else if (['Is there any admission test?', 'is there any admission test' , 'kia course start karna sa phela koi entry test hoga' , 'is there any entry test for admission' , 'admission sa phela entry test dena parha ga'].indexOf(elem.value.toLowerCase()) !== -1) {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> Yes, students may need to pass a basic entry test before enrollment. </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 2000)
        }
        else if (['What is the monthly fee?', 'what is the monthly fee' , 'monthly fees kia hogi' , 'fees pay karna ka kia tariqa ha' , 'mahana kia charges hoga' , 'fees' , 'fees kia hogi'].indexOf(elem.value.toLowerCase()) !== -1) {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> The monthly fee is PKR 1035. This is our Maintenance Charges. </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 2000)
        }
        else if (['How can I pay my fee?', 'How can I pay my fees' , 'how can I pay my fees' , 'how can i pay my fees' , 'or ma kesa jama karwao ga fees' , 'fees kesa pay karni hogi' , 'fees pay karna ka kia tariqa hoga' , 'how to pay the fees'].indexOf(elem.value.toLowerCase()) !== -1) {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> You can pay your fee via Easypaisa, or directly at our office. </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 2000)
        }
        else if (['How can I pay my fee?', 'How can I pay my fees' , 'how can I pay my fees' , 'how can i pay my fees' , 'or ma kesa jama karwao ga fees' , 'fees kesa pay karni hogi' , 'fees pay karna ka kia tariqa hoga' , 'how to pay the fees'].indexOf(elem.value.toLowerCase()) !== -1) {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> You can pay your fee via Easypaisa, or directly at our office. </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 2000)
        }
        else {
            setTimeout(function () {

                list.innerHTML += "<li class='bot-msg'> Sorry i can't understand. </li>"
                typing.style.display = 'none';
                scrollToBottom();
            }, 2000)
        }
        elem.value = ""
    }
}

function quickSend(key) {
    list.innerHTML += "<li class='user-msg'>" + key + "</li>";
    typing.style.display = "block";

    setTimeout(function () {
        var ans = replies[key] || "Sorry, I don't have that info.";
        list.innerHTML += "<li class='bot-msg'>" + ans + "</li>";
        typing.style.display = "none";
        scrollToBottom();
    }, 1500);

    scrollToBottom();
}