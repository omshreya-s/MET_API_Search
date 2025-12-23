// Working Example
/*
Our program takes an art topic someone is interested in and searches for
art corresponding to it in the Metropolitan Museum of Art Database. The program then
returns the id, title, and artist of the first five object ids. The program will throw an
error and end if someone puts in an invalid topic. If there are less than five art pieces relating
to the topic, the program will print all available art pieces.
*/
import readline from "node:readline";
import { stdin as input, stdout as output } from "node:process";

console.log("Hello! Let's search through the Metropolitan Museum of Art.");

let response = "";

const rl = readline.createInterface({ input, output });

rl.question("Please input what art topic you want to learn more about: ", answer => {
  response = answer;
  console.log("Loading...");

  rl.close();

  const searchUrl = new URL("https://collectionapi.metmuseum.org/public/collection/v1/search");

  searchUrl.searchParams.append("q", response);

  let topFiveID = "stop";

  fetch(searchUrl.toString())
    .then(res => (res.ok ? res.json() : Promise.reject(new Error("No results :("))))
    .then(data => {
      topFiveID = data.objectIDs.slice(0, 5);

      topFiveID.forEach(id => {
        const objectURL = "https://collectionapi.metmuseum.org/public/collection/v1/objects/" + `${id}`;
        fetch(objectURL)
          .then(res => (res.ok ? res.json() : Promise.reject(new Error("Invalid ID :("))))
          .then(data => console.log(`ID: ${data.objectID}, Title: ${data.title}, Artist: ${data.artistDisplayName}`))
          .catch(_ => console.log("Invalid ID."));
      });
    })
    .catch(_ => console.log("No results. Program stopped!"));
});
