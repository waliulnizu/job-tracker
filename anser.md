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

ans 3:
Event Bubbling হলো এমন একটি প্রক্রিয়া যেখানে event প্রথমে target element-এ ঘটে, তারপর parent → grandparent হয়ে উপরের দিকে propagate করে।

ans 4:
Event Delegation হলো parent element-এ event listener বসিয়ে child element-এর event handle করা।
এটি useful কারণ:

কম memory ব্যবহার করে

Dynamic element handle করা যায়

Performance ভালো হয়

ans 5:
Difference between preventDefault() and stopPropagation()

preventDefault() → Browser-এর default action বন্ধ করে।

stopPropagation() → Event bubbling (propagation) বন্ধ করে।
