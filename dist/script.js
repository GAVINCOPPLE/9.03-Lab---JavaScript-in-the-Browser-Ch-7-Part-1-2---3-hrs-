document.getElementById("lineupForm").addEventListener("submit", myLineUp);

function myLineUp(event) {

    // stop the page from reloading
    event.preventDefault();

    // get the selected status
    let status = document.querySelector('input[name="status"]:checked').value;

    // get the selected date
    let date = document.getElementById("gameDate").value;

    // get the checked players
    let players = document.querySelectorAll('input[type="checkbox"]:checked');

    // store player names here
    let playerList = "";

    // add each selected player to the list
    players.forEach(function(player){
        playerList += player.value + " ";
    });

    // show info in the console
    console.log("Status: " + status);
    console.log("Date: " + date);
    console.log("Players: " + playerList);

    // combine everything into one string
    let result = "Status: " + status + " | Date: " + date + " | Players: " + playerList;

    // print it on the page
    document.getElementById("output").innerHTML = result;
}