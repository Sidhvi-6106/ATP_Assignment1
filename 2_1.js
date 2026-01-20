 //HANDS-ON 1: Smart Login Status Engine
//Initial data:
let isLoggedIn = true;
let isProfileComplete = false;

// 4. Store the result in message
let message;
//1. If user is not logged in → show "Please login"
if (!isLoggedIn) {
    message = "please login";
}
//   2. If logged in but profile incomplete → show "Complete your profile"
else if (!isProfileComplete) {
    message = "complete your profile";
}
//3. If logged in and profile complete → show "Welcome back!"
else {
    message = "welcome back";
}
// 5. Print the message
console.log("result:", message);