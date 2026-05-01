import fs from "fs";

let database = {};
const file = "data.json";

function SET(key1, value1, key2, value2) {
  const fileRead = fs.readFileSync(file, "utf8");
  let fileData = JSON.parse(fileRead);
  const newObje = { [key1]: value1, [key2]: value2 };
  fileData.push(newObje);

  const jsonData = JSON.stringify(fileData, null, 2);

  fs.writeFileSync(file, jsonData, function () {
    console.log("add file writed succesfuly");
  });
}

// SET("id", 1, "model", "Alto 800");

function GET(id) {
  try {
    const fileRead = fs.readFileSync(file, "utf8");
    const users = JSON.parse(fileRead);
    const value = users.filter((user) => user.id === id);

    return value;
  } catch (error) {
    console.error("Something went wrong: ", error);
  }
}

// const value = GET('90');
// console.log("value is: ", value)

function DELETE(id) {
  try {
    const fileData = fs.readFileSync(file, "utf8");
    const data = JSON.parse(fileData);

    const matchData = data.filter((user) => user.id !== id);

    // delete matchData;

    const changeData = JSON.stringify(matchData, null, 2);
    fs.writeFile(file, changeData, function () {
      console.log("delete file writed successfully");
    });
  } catch (err) {
    console.error("something went wrong: ", err);
  }
}

// DELETE("80");

function query(id) {
  console.time();
  try {
    const fileRead = fs.readFileSync(file);
    const users = JSON.parse(fileRead);

    const keyAll = Object.keys(users).filter((user_id) => user_id === id);

    console.timeEnd();
    return keyAll;
  } catch (error) {
    console.error("something went wrong: ", error);
  }
}

const data = query("49587");
console.log("data query", data);

function index(value) {
  console.time();
  const indexFileRead = fs.readFileSync("index.json", "utf8");
  const indexData = JSON.parse(indexFileRead);
  const fileRead = fs.readFileSync(file, "utf8");
  const fileData = JSON.parse(fileRead);

  const indexNum = indexData[value];

  const indexValue = fileData[indexNum];

  console.timeEnd();

  return indexValue.user;
}

const indexValue = index("49587");
console.log("index value is: ", indexValue);

function createUser() {
  let users = [];
  if (fs.existsSync(file)) {
    const content = fs.readFileSync(file, "utf8");
    users = JSON.parse(content);
  }
  for (let i = 0; i < 50000; i++) {
    const dataToAdd = { id: `${i + 1}`, user: `${i + 1}` };

    users.push(dataToAdd);

    const jsonData = JSON.stringify(users, null, 2);
    fs.writeFileSync(file, jsonData, function () {
      console.log("file writes successfully");
    });
  }
}

// createUser()

function writeIndex() {
  try {
    let index = {};
    const fileRead = fs.readFileSync(file, "utf8");
    const fileData = JSON.parse(fileRead);
    console.log("file data is: ", fileData);
    const userValue = fileData.map((users, i) => (index[users.user] = i));

    const jsonData = JSON.stringify(index, null, 2);
    fs.writeFileSync("index.json", jsonData, function () {
      console.log("index file writes successfully");
    });
    console.log("index is: ", index);
  } catch (error) {
    console.log("error writing index file: ", error);
  }
}

// writeIndex();
