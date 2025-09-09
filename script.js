
var numbers = Array.from({ length: 16 }, function(_, i) { return i; });
var shufflecount = 0;
var num_array_2 = [];

function displayNumbers(nums, message_flag) {
    var tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = '';

    for (var i = 0; i < 8; i++) {
    var row = document.createElement("tr");

    var td1 = document.createElement("td");
    td1.textContent = numbers[i];
    row.appendChild(td1);

    var td2 = document.createElement("td");
    td2.textContent = numbers[i + 8];
    row.appendChild(td2);

    tableBody.appendChild(row);
    }
    var message = document.getElementById('message');
    message.style.display = (message_flag === true) ? "block" : "none";
}

function shuffleNumbers(col) {
    var message_flag = false;
    if (col === 2) {
    for (var i = 0; i < 8; i++) {  
        var temp = numbers[i];
        numbers[i] = numbers[8+i];
        numbers[8+i] = temp;
    }
    }

    num_array_2[0]=numbers[15];
    num_array_2[1]=numbers[7];
    num_array_2[2]=numbers[14];
    num_array_2[3]=numbers[6];
    num_array_2[4]=numbers[13];
    num_array_2[5]=numbers[5];
    num_array_2[6]=numbers[12];
    num_array_2[7]=numbers[4];
    num_array_2[8]=numbers[11];
    num_array_2[9]=numbers[3];
    num_array_2[10]=numbers[10];
    num_array_2[11]=numbers[2];
    num_array_2[12]=numbers[9];
    num_array_2[13]=numbers[1];
    num_array_2[14]=numbers[8];
    num_array_2[15]=numbers[0];

    numbers = [].concat(num_array_2);
    shufflecount++;
    if (shufflecount === 4) {
    message_flag = true;
    displaymessage();
    shufflecount = 0;
    numbers = Array.from({ length: 16 }, function(_, i) { return i; });
    }
    displayNumbers(num_array_2, message_flag);
}

function displaymessage() {
    var message = document.getElementById('message');
    message.style.display = "block";
    message.textContent = "Your Number is " + num_array_2[5];
}

function reset() {
    numbers = Array.from({ length: 16 }, function(_, i) { return i; });
    shufflecount = 0;
    displayNumbers(numbers);
    document.getElementById("message").style.display = "none";
}

// Event listeners instead of inline onclick
document.getElementById("col1").addEventListener("click", function(){ shuffleNumbers(1); });
document.getElementById("col2").addEventListener("click", function(){ shuffleNumbers(2); });
document.getElementById("resetBtn").addEventListener("click", reset);

// Initial render
displayNumbers(numbers);