const menuItems = document.querySelectorAll(".mega-menu-right li");
const submenus = document.querySelectorAll(".submenu");

menuItems.forEach((item) => {

    item.addEventListener("mouseenter", () => {

        menuItems.forEach((li)=>{

            li.classList.remove("active");

        });

        item.classList.add("active");

        const target=item.dataset.menu;

        submenus.forEach((submenu)=>{

            submenu.classList.remove("active");

        });

        document.getElementById(target).classList.add("active");

    });

});