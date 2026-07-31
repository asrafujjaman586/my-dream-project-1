// ========================================
// SafePath - Profile Drawer
// ========================================

// Profile Elements

const profileBtn =
document.querySelector("#profileBtn");

const profileDrawer =
document.querySelector("#profileDrawer");

const overlay =
document.querySelector("#overlay");


// Open Profile Drawer

profileBtn.addEventListener("click", (e) => {

    e.preventDefault();

    profileDrawer.classList.add("active");

    overlay.classList.add("active");

});


// Close Profile Drawer

function closeProfileDrawer(){

    profileDrawer.classList.remove("active");

    overlay.classList.remove("active");

}


// Click Overlay

overlay.addEventListener("click", () => {

    closeProfileDrawer();

});


// ESC Key Close

document.addEventListener("keydown", (e)=>{

    if(e.key==="Escape"){

        closeProfileDrawer();

    }

});