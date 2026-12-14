/* Problem: Given the percentage of test cases passed in a CI build, report build health.
100% → Green Build
90–99% → Stable (investigate failures)
70–89% → Unstable
Below 70% → Broken Build (block deployment)*/

let buildHealthreport = 65;
if (buildHealthreport === 100) {
    console.log("🟢 Green build");
}
else if (buildHealthreport >= 90 && buildHealthreport <= 99) {
    console.log("🟡 Stable -investigate failures");
}
else if (buildHealthreport >= 70 && buildHealthreport <= 89) {
    console.log(" ⚪ UnStable");
}
else {
    console.log("🔴 Broken Build — Block deployment");
}



