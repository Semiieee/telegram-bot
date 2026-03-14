const TelegramBot = require('node-telegram-bot-api');
const path = require('path');

const token = "8725741047:AAHKHUyf7NFDbXu4uQl_TtqZqartCgCg5jQ";
const bot = new TelegramBot(token, { polling: true });

const groups = {
  group1: {
    name: "💃 Group 1 - 9:00 Խումբ",
    photo: path.join(__dirname, "photos/group1/lineUp.jpg"),
    schedule: "Շաբաթ—կիրակի 9:00-10:30",
    price: "30 GEL",
    address: "Ախալքալաք Ազատության 87/3",
    video: "https://youtube.com/",
    chat: "https://t.me/lineup09 ",
    chat: "https://t.me/lineup09   "
  }, 
  group2: {
    name: "💃 Group 2 - 10:30 խումբ",
    photo: path.join(__dirname, "photos/group2/lineUp.jpg"),
    schedule: " Շաբաթ-Կիրակի — 10:30 - 12:00",
    price: "30 GEL",
    address: "Ախալքալաք Ազատության 87/3",
    video: "https://youtube.com/",
    chat: "https://t.me/Lineup10_30",
    chat: "https://t.me/Lineup10_30"
  },
  group3: {
    name: "💃 Group 3 - 12։00 խումբ",
    photo: path.join(__dirname, "photos/group3/lineUp.jpg"),
    schedule: "Շաբաթ — կիրակի 12:00 - 13:30",
    price: "30 GEL",
    address: "Ախալքալաք Ազատության 87/3",
    video: "https://youtube.com/",
    chat: "t.me/LineUP12_00"
  },
  group4: {
    name: "💃 Group 4 - 13։30 Խումբ",
    photo: path.join(__dirname, "photos/group4/lineUp.jpg"),
    schedule: "Շաբաթ — կիրակի 13:30 - 15:00",
    price: "30 GEL",
    address: "Ախալքալաք Ազատության 87/3",
    video: "https://youtube.com/",
    chat: "https://t.me/LineUP13_30"
  },
  group5: {
    name: "💃 Group 5 - 15։00 Խում",
    photo: path.join(__dirname, "photos/group5/lineUp.jpg"),
    schedule: "Շաբաթ — կիրակի 15:00 - 16:30",
    price: "30 GEL",
    address: "Ախալքալաք Ազատության 87/3",
    video: "https://youtube.com/",
    chat: "https://t.me/+xEYhQSitzrBmOTVi"
  },
  group6: {
    name: "💃 Group 6 - 16։30 Խումբ",
    photo: path.join(__dirname, "photos/group6/lineUp.jpg"),
    schedule: "Շաբաթ — կիրակի 16:30 - 18։00",
    price: "30 GEL",
    address: "Ախալքալաք Ազատության 87/3",
    video: "https://youtube.com/",
    chat: "https://t.me/+N_mB-O9jCYc4YzAy"
  },
  group7: {
    name: "💃 Group 7 - 18։00 Խումբ",
    photo: path.join(__dirname, "photos/group7/lineUp.jpg"),
    schedule: "Շաբաթ — կիրակի 18:00 - 19:30",
    price: "30 GEL",
    address: "Ախալքալաք Ազատության 87/3",
    video: "https://youtube.com/",
    chat: "https://t.me/Lineup18_00"
  },
  group8: {
    name: "🥁 Group 8 - Դհոլ ",
    photo: path.join(__dirname, "photos/group8/lineUp.jpg"),
    schedule:  " Ուրբաթ — կիրակի  17:00 - 21:00",
    price:" 35 GEL",
    address: "Ախալքալաք Ազատության 87/3",
    video: "https://youtube.com/",
    chat: "https://t.me/+g5-iHfSjHwFiNzJi"
  },
  group9: {
    name: "🎭 Group 9 -Թատերարվեստ ",
    photo: path.join(__dirname, "photos/group9/lineUp.jpg"),
    schedule: "Շաբաթ — կիրակի 13:30 - 15:00",
    price: "30 GEL",
    address: "Ախալքալաք Ազատության 87/3",
    video: "https://youtube.com/",
    chat: "https://t.me/+-U5gtif8-yU5Mzhi"
  },
  group10: {
    name: "💃 Group 10 -Գոմանի «Արէ» Խումբ",
    photo: path.join(__dirname, "photos/group10/lineUp.jpg"),
    schedule: "Շաբաթ — կիրակի 12:00 - 15:00",
    price: "30 GEL",
    address: "Ախալքալաք Ազատության 87/3",
    video: "https://youtube.com/",
    chat: "https://t.me/+y2l1kYHHM1s2ODVi"
  },
  group11: {
    name: "💃 Group 11 - Դիլիսկայի «Արէ» Խումբ  ",
    photo: path.join(__dirname, "photos/group11/lineUp.jpg"),
    schedule: "Երկուշաբթի — Չորեքշաբթի 15:00 - 16:30",
    price: "30 GEL",
    address: "Ախալքալաք Ազատության 87/3",
    video: "https://youtube.com/",
    chat: "https://t.me/+KmV5OVTCJ2UyMTQy"
  },
 
};

function mainMenu(chatId) {
  bot.sendMessage(chatId, "💃 Պարային համույթ", {
    reply_markup: {
      inline_keyboard: [
        [{ text: "💃 Մեր խմբերը", callback_data: "groups" }],
        [{ text: "💬 Chat", url: "https://t.me/lineup_Akhalkalak" }],
        [{ text: "🌐 Կայքեր", callback_data: "socials" }]
      ]
    }
  });
}

bot.onText(/\/start/, (msg) => {
  mainMenu(msg.chat.id);
});

bot.on("callback_query", (query) => {
  const chatId = query.message.chat.id;
  const data = query.data;

  console.log("Нажато:", data);

  // Показать список групп
  if (data === "groups") {

    const keyboard = Object.keys(groups).map(key => {
      return [{ text: groups[key].name, callback_data: key }];
    });

    keyboard.push([{ text: "⬅️ Հետ դեպի խմբեր" , callback_data: "back" }]);

    bot.sendMessage(chatId, " Ընտրիր  խումբը:", {
      reply_markup: {
        inline_keyboard: keyboard
      }
    });
  }

  // Показать конкретную группу
  else if (groups[data]) {

    const group = groups[data];
    const buttons = [];

    if (group.video) {
      buttons.push([{ text: "🎥 Դիտել տեսանյութ", url: group.video }]);
    }

    // if (group.chat) {
    //   buttons.push([{ text: "💬 Զրուցարան", url: group.chat }]);
    // }

    if (group.chat) {
      buttons.push([{ text: " 📸 Նկարներ,վիդեոներ և Զրուցարան ", url: group.chat }]);
    }
    

    buttons.push([{ text: "⬅️ Ետ դեպի խմբեր", callback_data: "groups" }]);

    bot.sendPhoto(chatId, group.photo, {
      caption: `${group.name}

📅 Расписание: ${group.schedule}
💰 Цена: ${group.price}
📍 Адрес: ${group.address}`,
      reply_markup: {
        inline_keyboard: buttons
      }
    }).catch(err => console.log("Ошибка фото:", err));
  }

  else if (data === "socials") {
    bot.sendMessage(chatId, "🌐 Наши соцсети:", {
      reply_markup: {  
        inline_keyboard: [
          [{ text: "Instagram", url: "https://www.instagram.com/lineup_akhalkalaki" }],
          [{ text: "lineupe", url: "https://lineup.ge/" }],
          [{ text: "Facebook", url: "https://www.facebook.com/" }],
          [{ text: "YouTube", url: "https://youtube.com/" }],
          [{ text: "⬅️ Назад", callback_data: "back" }]
        ]
      }
    }); 
  }

  else if (data === "back") {
    mainMenu(chatId);
  } 

  bot.answerCallbackQuery(query.id);
});

console.log("💃 Radik bot запущен"); 