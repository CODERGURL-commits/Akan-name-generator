# Akan-name-generator
you are assigned an Akan name according to the day of the week you were born 
[index.html](https://github.com/user-attachments/files/22597999/index.html)
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="style.css">
    <title>Akan name</title>
</head>

<body>
    <h1>AKAN NAMING SYSTEM</h1>
    <p class="p">The ghanians have a long tradition and easier methods of naming their children. <br> They use a method known as
        <em>Akan</em> simply naming their children using days of the week.</p>


    <div class="form">
        <strong>FORM:</strong>
        <form>
            <div>
                <label for="name">Name:</label>
                <input type="text" id="name" name="name" required>
            </div>

            <div>
                <label for="dob">Date of Birth:</label>
                <input type="date" id="dob" name="dob" required>
            </div>

            <div>
                <label for="gender">Gender:</label>
                <select name="gender" id="gender" required>
                    <option value="">--select--</option>
                    <option value="male">male</option>
                    <option value="female">female</option>
                </select>
            </div>

            <div>
                <button type="submit" id="btn">submit</button>
            </div>
        </form>
    </div>


    <div class="section">
        <h2>AKAN NAMES BY DAY</h2>
        <ul>
            <li SUNDAY-male="Kwasi" female="Akosua"></li>
            <li MONDAY-male="Kwadwo" female="Adowa"></li>
            <li TUESDAY-male="Kwabena" female="Abenaa"></li>
            <li WEDNESDAY-male="Kwaku" female="Akua"></li>
            <li THURSDAY-male="Yaw" female="yaa"></li>
            <li FRIDAY-male="Kofi" female="Afua"></li>
            <li SATURDAY-male="Kwame" female="Ama"></li>
        </ul>
    </div>

    <script src="style.js"></script>
</body>

</html>
