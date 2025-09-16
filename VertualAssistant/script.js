let btn = document.querySelector("#btn")
let content = document.querySelector("#content")
let voice = document.querySelector("#voice")

function speak(text) {
    let text_speak = new SpeechSynthesisUtterance(text)
    text_speak.rate = 1
    text_speak.pitch = 1
    text_speak.volume = 1
    text_speak.lang = "hi-IN"
    window.speechSynthesis.speak(text_speak)

}

function wish() {
    let day = new Date()
    let hours = day.getHours()
    if (hours >= 0 && hours < 12) {
        speak("Good Morning Sir")
    }
    else if (hours >= 12 && hours < 16) {
        speak("Good Afternoon Sir")
    }
    else {
        speak("Good Evening Sir")
    }
}
// window.addEventListener('load',()=>{
//     wish()
// })

let speechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = new speechRecognition()
recognition.onresult = (event) => {
    let currentIndex = event.resultIndex
    let transcript = event.results[currentIndex][0].transcript
    content.innerText = transcript
    takeCommand(transcript.toLowerCase())

}

btn.addEventListener("click", () => {
    recognition.start()
    btn.style.display = "none"
    voice.style.display = "block"
})


function takeCommand(message) {
    btn.style.display = "flex"
    voice.style.display = "none"

    if (message.includes("hello") || message.includes("hey")) {
        speak("hello sir, What can i help you ?");
    }
    else if (message.includes("who are you") || message.includes("what is your name") || message.includes("tell me again") || message.includes("what ise your name")) {
        speak("I Am Virtual Assistant and my name is nku, Created by Mister Nikhil Sir")
    }
    else if (message.includes("how are you") || message.includes("how r u")) {
        speak("I am fine, and you")
    }
    else if (message.includes("open youtube")) {
        speak("opening youtube...")
        window.open("https://www.youtube.com/", " _blank")
    }
    else if (message.includes("open instagram")) {
        speak("opening instagram nikhil sir profile...")
        window.open("https://www.instagram.com/n_ku_verma/", " _blank")
    }
    else if (message.includes("open facebook")) {
        speak("opening facebook...")
        window.open("https://www.facebook.com/", " _blank")
    }
    else if (message.includes("open chat gpt")) {
        speak("opening chatgpt...")
        window.open("https://chatgpt.com/", " _blank")
    }
    else if (message.includes("open linkedin")) {
        speak("opening linkedin nikhil sir profile...")
        window.open("https://www.linkedin.com/in/nikhilverma2118/", " _blank")
    }
    else if (message.includes("open github")) {
        speak("opening github nikhil sir profile...")
        window.open("https://github.com/nikhilverma2118", " _blank")
    }
    else if (message.includes("open calculator")) {
        speak("opening calculator...")
        window.open("calculator://")
    }
    else if (message.includes("date")) {
        let date = new Date().toLocaleString(undefined, { day: "numeric", month: "short" })
        speak(date)
    }
    else if (message.includes("time")) {
        let time = new Date().toLocaleString(undefined, { hour: "numeric", minute: "numeric" })
        speak(time)
    }
    else {
        speak(message.replace("nku", ""))
        window.open(`https://www.google.com/search?q=${message.replace("nku", "")}`)
    }

}


