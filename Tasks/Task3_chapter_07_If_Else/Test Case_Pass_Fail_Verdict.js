// Problem: Compare actual result with expected result and print test verdict.

/* expected = "Login Successful"
actual   = "Login Successful"
Output: ✅ Test Passed

expected = "Login Successful"
actual   = "Invalid Credentials"
Output: ❌ Test Failed — Expected: Login Successful, Got: Invalid Credentials */


let actual = "Invalid Credentials";
let expected = "Login Successful";

if (actual === expected) {
    console.log("✅ Test Passed")
}
else {
    console.log("❌ Test Failed — Expected: Login Successful, Got: Invalid Credentials");
}

