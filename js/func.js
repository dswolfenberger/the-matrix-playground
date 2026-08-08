const button = document.querySelector("#choose");

button.addEventListener("click", function () {

    const checkedRadio = document.querySelector('input[name="color"]:checked');
    if (!checkedRadio) {
        alert("Please make a decision.");
        return; 
    }
    
    const color = document.querySelector(
        'input[name="color"]:checked'
    ).value;

    let path;

    if (color === "redpill") {
        path = "You wake from the simulation.";
    } else {
        path = "You wake in your bed and believe whatever you want to believe.";
    }

    alert(`${path}`);
    console.log(`${path}`);
});