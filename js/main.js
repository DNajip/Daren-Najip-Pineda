function loadSection(section){
    const container = document.getElementById("content");

    if(section === "sobre-mi"){
        container.innerHTML = ` 
            <h2> Bienvenido</h2>
        `;
    }
    if (section === "proyectos-desarrollo"){
        container.innerHTML = `
            <h2> Desarrollo </h2>
        `;
    }
}