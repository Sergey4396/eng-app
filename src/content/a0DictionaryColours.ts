// Словарь A0 · Тема «Цвета».

import { word, type DictionaryTopicData } from "./a0DictionaryShared";

export const COLOURS_TOPIC: DictionaryTopicData = {
  slug: "colours",
  title: "Цвета",
  description:
    "10 основных цветов, ещё несколько оттенков и слова, чтобы спросить и назвать цвет.",
  words: [
    word("colour", "colour", "/ˈkʌlə/", "цвет", "What's your favourite colour?", "Какой твой любимый цвет?", "BrE; в AmE — color /ˈkʌlə/"),
    word("red", "red", "/red/", "красный", "The apple is red.", "Яблоко красное."),
    word("blue", "blue", "/bluː/", "синий; голубой", "The sky is blue.", "Небо голубое."),
    word("green", "green", "/ɡriːn/", "зелёный", "The tree is green.", "Дерево зелёное."),
    word("yellow", "yellow", "/ˈjeləʊ/", "жёлтый", "The sun is yellow.", "Солнце жёлтое."),
    word("black", "black", "/blæk/", "чёрный", "My cat is black.", "Моя кошка чёрная."),
    word("white", "white", "/waɪt/", "белый", "Milk is white.", "Молоко белое."),
    word("orange", "orange", "/ˈɒrɪndʒ/", "оранжевый", "My bag is orange.", "Моя сумка оранжевая.", "orange — это и цвет, и фрукт: an orange — апельсин"),
    word("brown", "brown", "/braʊn/", "коричневый", "The table is brown.", "Стол коричневый."),
    word("grey", "grey", "/ɡreɪ/", "серый", "The cat is grey.", "Кошка серая.", "BrE; в AmE — gray"),
    word("pink", "pink", "/pɪŋk/", "розовый", "Her bag is pink.", "Её сумка розовая."),
    word("purple", "purple", "/ˈpɜːpl/", "фиолетовый", "I like purple.", "Мне нравится фиолетовый."),
    word("light", "light", "/laɪt/", "светлый", "I like light blue.", "Мне нравится светло-голубой.", "light blue — светло-голубой; light — также «свет» и «лёгкий»"),
    word("dark", "dark", "/dɑːk/", "тёмный", "The door is dark brown.", "Дверь тёмно-коричневая.", "dark green — тёмно-зелёный"),
    word("favourite", "favourite", "/ˈfeɪvərɪt/", "любимый", "Blue is my favourite colour.", "Синий — мой любимый цвет.", "BrE; в AmE — favorite"),
    word("what-colour-is-it", "What colour is it?", "/wɒt ˈkʌlə ɪz ɪt/", "Какого это цвета?", "— What colour is it? — It's red.", "— Какого это цвета? — Красный."),
    word("whats-your-favourite-colour", "What's your favourite colour?", "/wɒts jɔː ˈfeɪvərɪt ˈkʌlə/", "Какой твой любимый цвет?", "— What's your favourite colour? — Blue.", "— Какой твой любимый цвет? — Синий."),
  ],
};
