function myChat(e) {
    var chats = document.querySelector('#chat')

    if (e.keyCode == 13) {
        var chat = e.target.value;
        chats.innerHTML += `<li class="align-self-end" > ${chat} </li>`
        e.target.value = ""

        if (['hi','hello','salam','listen'].includes(chat)) {
            function chatReturn() {
                chats.innerHTML += `<li> Hi there! How are you today? </li>`
            }
            setTimeout(chatReturn, 3000)
        }

        else if (['fruits','fruit','phal','juicy','sweet'].some(word => chat.toLowerCase().includes(word))) {
            function chatReturn() {
                chats.innerHTML += `<li class='align-self-start'> Do you want to know about fruits ? </li>`
            }
            setTimeout(chatReturn, 3000)
        }

        /*else if (['apple','orange','mango','papaya','grapes','watermelon'].includes(chat)) {
            function chatReturn() {
                chats.innerHTML += `<li class='align-self-start'> Do you want to know about ${chat} ? </li>`
            }
            setTimeout(chatReturn, 3000)
        }*/

        else if (chat.includes("apple")) {
            function chatReturn() {
                chats.innerHTML += `<li class='align-self-start'> 🍏 Apples are rich in fiber and vitamin C! </li>`;
            }
            setTimeout(chatReturn, 2000)
        }

        else if (chat.includes("mango")) {
            function chatReturn() {
                chats.innerHTML += `<li class='align-self-start'> 🥭 Mango is called the king of fruits in Pakistan! </li>`;
        }
            setTimeout(chatReturn, 2000)
        }

        else if (chat.includes("orange")) {
            function chatReturn() {
                chats.innerHTML += `<li class='align-self-start'> 🍊 Oranges are a great source of Vitamin C and keep your immune system strong! </li>`;
        }
            setTimeout(chatReturn, 2000)
        }

        else if (chat.includes("papaya")) {
            function chatReturn() {
                chats.innerHTML += `<li class='align-self-start'> 🍃 Papaya is good for digestion and contains papain enzyme. </li>`;
        }
            setTimeout(chatReturn, 2000)
        }

        else if (chat.includes("grapes")) {
            function chatReturn() {
                chats.innerHTML += `<li class='align-self-start'> 🍇 Grapes are full of antioxidants and are used to make raisins and wine. </li>`;
        }
            setTimeout(chatReturn, 2000)
        }

        else if (chat.includes("watermelon")) {
            function chatReturn() {
                chats.innerHTML += `<li class='align-self-start'> 🍉 Watermelon is 92% water and keeps you hydrated in summer! </li>`;
        }
            setTimeout(chatReturn, 2000)
        }

        else {
            function chatReturn() {
                chats.innerHTML += `<li> I didn't understand that. Try asking about fruits! </li>`
            }
            setTimeout(chatReturn, 3000)
        }
    }
}
