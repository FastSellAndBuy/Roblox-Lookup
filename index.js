<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Guzi Roblox Lookup</title>
<link rel="stylesheet" href="style.css">
</head>
<body>

<div class="bg"></div>

<div class="container">
    <h1>Guzi Roblox Lookup</h1>

    <div class="search-box">
        <input type="text" id="username" placeholder="Enter Roblox username">
        <button onclick="lookup()">Search</button>
    </div>

    <div id="result" class="card hidden">
        <img id="avatar">
        <h2 id="name"></h2>
        <p id="userid"></p>
        <p id="created"></p>
        <p id="lastonline"></p>
        <p id="desc"></p>

        <h3>Past Usernames</h3>
        <ul id="past"></ul>

        <h3>Badges</h3>
        <div id="badges" class="grid"></div>

        <h3>Outfit</h3>
        <div id="outfit" class="grid"></div>
    </div>
</div>

<script src="script.js"></script>
</body>

</html>
