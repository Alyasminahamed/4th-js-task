document.querySelector("#form-vaild").addEventListener("submit", function (event) {
    event.preventDefault();

    var works = document.querySelector("#works").value;
    var result = document.querySelector("#result");

    if (works == "") {
        alert("Enter Data");
    } else {
        var myLi = document.createElement("li");
        myLi.textContent = works + " ";

        var deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "btn btn-sm btn-danger mt-3";

        deleteBtn.addEventListener("click", function () {
            myLi.remove();
        });

        myLi.appendChild(deleteBtn);

        result.appendChild(myLi);

        document.querySelector("#works").value = "";
    }
});
