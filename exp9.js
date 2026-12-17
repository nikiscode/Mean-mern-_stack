let data= {"name":"AMITY","State":"Karnataka"};
console.log(data)
console.log(typeof (data))
let student =JSON.stringify(data);
console.log(student)
console.log(typeof (student))
console.log(JSON.parse(student,null,10));
console.log(typeof (JSON.parse(student,null,10)))
