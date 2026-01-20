
//HANDS-ON 2: Course Price Tag Labeler

//Initial data:
     let price = 1299;
//   4. Store label in courseTag
let courseTag;
//   1. If price < 500 → "Budget Course"
if (price < 500)
{
    courseTag = "budGet course"
}
//   2. If price between 500–1000 → "Standard Course"
else if (price >= 500 && price < 1000){
    courseTag = "standard course"
}
//3. If price > 1000 → "Premium Course"
else{
    courseTag = "premium course"
}
//   5. Print the label
console.log(courseTag);