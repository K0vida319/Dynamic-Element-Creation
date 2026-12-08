function addEmployee()
{
    var empName = document.getElementById("employeeName").value;
    var empRole = document.getElementById("employeeRole").value;

    var details = document.createElement("div");
    details.style.color = "black";
    details.style.border = "1px solid white";
    details.style.margin = "20px";
    details.style.padding ="10px 20px";
    details.style.backgroundColor = "rgb(200, 244, 200)";
    details.style.borderRadius = "20px";
    details.style.textShadow = "5px 5px 5px black";

    var ename = document.createElement("h2");
    ename.innerHTML = `Name : ${empName}`;

    var erole = document.createElement("p");
    erole.innerHTML = `Role : ${empRole}`;
    erole.style.fontSize = "20px";

    document.querySelector("#employeeDetails").appendChild(details).appendChild(ename);
    document.querySelector("#employeeDetails").appendChild(details).appendChild(erole);

}