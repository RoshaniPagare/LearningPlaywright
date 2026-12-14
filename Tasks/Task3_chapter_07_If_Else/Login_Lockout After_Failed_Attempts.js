/* 
Problem: Track failed login attempts. Lock the account after 3 failed attempts.
Sample Input/Output:
Input: attempts = 2
Output: 1 attempt left before lockout

Input: attempts = 3
Output: 🔒 Account Locked — Contact support

Input: attempts = 0
Output: Login successful */

let Loginattempt = 3;

if (Loginattempt == 0) {
    console.log("Login Successful");
}
else if (Loginattempt == 1) {
    console.log("2 attempt left before lockout");
}
else if (Loginattempt == 2) {
    console.log("1 attempt left before lockout")
}
else {
    console.log("🔒 Account Locked — Contact support");
}
