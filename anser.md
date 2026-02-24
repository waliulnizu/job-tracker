ans 1: getElementById()
getElementById() → ID দিয়ে একটি element রিটার্ন করে।
getElementsByClassName() → class দিয়ে একাধিক element রিটার্ন করে (HTMLCollection, live)।
querySelector() → CSS selector দিয়ে প্রথম matching element রিটার্ন করে।
querySelectorAll() → CSS selector দিয়ে সব matching element রিটার্ন করে (NodeList, static)।


ans 2: 
document.createElement() দিয়ে element তৈরি করি।
Content যোগ করি (innerText / innerHTML)।
appendChild() বা append() দিয়ে DOM-এ insert করি।

let div = document.createElement("div");
div.innerText = "Hello";
document.body.appendChild(div);

