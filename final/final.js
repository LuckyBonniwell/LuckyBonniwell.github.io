// variables from HTML
let matrix = document.getElementById("matrix");
let popup = document.getElementById("popup");
let phoneNumber = document.getElementById("phone-number");
let counter = document.getElementById("progress");

let columns = [];
let gameOver = false;
let columnCount = 10;
let rowCount = 10;

//single digit num
function randomDigit()
{
    return Math.floor(Math.random() * 10);
}

function setup()
{
    matrix.innerHTML = "";

    columnCount = Math.max(10, Math.floor(window.innerWidth / 25));
    rowCount = Math.ceil(window.innerHeight / 28) + 2;

    columns = [];
    gameOver = false;

    counter.textContent = "0 / 10";
    popup.classList.add("hidden");

    for (let i = 0; i < columnCount; i++)
    {
        let column = document.createElement("div");
        column.classList.add("column");
        column.style.minWidth = "0";
        let stream = document.createElement("div");
        stream.classList.add("stream");

        let speed = 5 + Math.random() * 10;

        stream.style.animationDuration = speed + "s";

        stream.style.animationDelay =
            -Math.random() * speed + "s";

        let columnData = {
            element: column,
            frozen: false,
            selectedNumber: null
        };

        // Generate nums
        for (let j = 0; j < rowCount; j++)
        {
            let number = document.createElement("div");
            number.classList.add("number");
            number.textContent = randomDigit();

            // every number gets different shades
            number.style.opacity = 0.3 + Math.random() * 0.7;

            number.addEventListener("click", function()
            {
                if (gameOver || columnData.frozen)
                {
                    return;
                }
                columnData.frozen = true;
                columnData.selectedNumber = number.textContent;

                column.classList.add("stopped");

                // Highlightering the selected numbers
                number.classList.add("selected");
                number.style.opacity = "1";

                checkWin();
            });

            stream.appendChild(number);
        }
        stream.addEventListener("animationiteration", function()
        {
        if (columnData.frozen || gameOver)
        {
            return;
        }

        let numbers = stream.querySelectorAll(".number");

        for (let number of numbers)
        {
            number.textContent = randomDigit();
        }
});
        column.appendChild(stream);
        matrix.appendChild(column);
        columns.push(columnData);
    }
}

function checkWin()
{
    let collected = [];
    let longest = [];
    for (let column of columns)
    {
        if (column.frozen)
        {
            collected.push(column.selectedNumber);

            if (collected.length > longest.length)
            {
                longest = [...collected];
            }
        } else
        {
            collected = [];
        }

        if (collected.length === 10)
        {
            counter.textContent = "10 / 10";

            showPhoneNumber(collected);

            return;
        }
    }

    counter.textContent = longest.length + " / 10";
}

setInterval(function()
{
    if (gameOver) return;

    for (let column of columns)
    {
        if (!column.frozen)
        {
            let numbers =
                column.element.querySelectorAll(".number");

            let index =
                Math.floor(Math.random() * numbers.length);

            numbers[index].style.opacity = 0.3 + Math.random() * 1;
        }
    }
}, 100);

function showPhoneNumber(numbers)
{
    gameOver = true;
    let digits = numbers.join("");
    let formattedNumber =
        "(" + digits.slice(0, 3) + ") " + digits.slice(3, 6) + "-" + digits.slice(6, 10);
    phoneNumber.textContent = formattedNumber;
    setTimeout(function()
    {
        if (gameOver)
        {
            popup.classList.remove("hidden");
        }
    }, 400);
}

// Restart button
document.getElementById("restart")
    .addEventListener("click", setup);

setup();