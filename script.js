function toggleMenu(menuId) {

    let menu = document.getElementById(menuId);

    if (menu.style.display === "block") {
        menu.style.display = "none";
    } else {
        menu.style.display = "block";
    }
}

function showMessage(text) {

    switch(text) {

        case "1.1 CT":
            alert("1.1 CT Questions");
            break;

        case "1.1 Mid":
            alert("1.1 Mid Questions");
            break;

        case "1.1 Final":
            alert("1.1 Final Questions");
            break;

        case "1.2 CT":
            alert("1.2 CT Questions");
            break;

        case "1.2 Mid":
            alert("1.2 Mid Questions");
            break;

        case "1.2 Final":
            alert("1.2 Final Questions");
            break;

        case "2.1 CT":
            alert("2.1 CT Questions");
            break;

        case "2.1 Mid":
            alert("2.1 Mid Questions");
            break;

        case "2.1 Final":
            alert("2.1 Final Questions");
            break;

        case "2.2 CT":
            alert("2.2 CT Questions");
            break;

        case "2.2 Mid":
            alert("2.2 Mid Questions");
            break;

        case "2.2 Final":
            alert("2.2 Final Questions");
            break;

        case "3.1 CT":
            alert("3.1 CT Questions");
            break;

        case "3.1 Mid":
            alert("3.1 Mid Questions");
            break;

        case "3.1 Final":
            alert("3.1 Final Questions");
            break;

        case "3.2 CT":
            alert("3.2 CT Questions");
            break;

        case "3.2 Mid":
            alert("3.2 Mid Questions");
            break;

        case "3.2 Final":
            alert("3.2 Final Questions");
            break;

        case "4.1 CT":
            alert("4.1 CT Questions");
            break;

        case "4.1 Mid":
            alert("4.1 Mid Questions");
            break;

        case "4.1 Final":
            alert("4.1 Final Questions");
            break;

        case "4.2 CT":
            alert("4.2 CT Questions");
            break;

        case "4.2 Mid":
            alert("4.2 Mid Questions");
            break;

        case "4.2 Final":
            alert("4.2 Final Questions");
            break;

        default:
            alert("Question not found");
    }
}