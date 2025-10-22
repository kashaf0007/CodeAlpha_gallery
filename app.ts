document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll<HTMLButtonElement>(".filter-btn");
  const items = document.querySelectorAll<HTMLElement>(".gallery .item");
  const emptyMsg = document.getElementById("emptyMsg") as HTMLElement;

 
  function filterGallery(category: string) {
    let anyVisible = false;

    items.forEach(item => {
      const itemCategory = item.dataset.category;

      if (category === "all" || itemCategory === category) {
        item.style.display = "block";
        anyVisible = true;
      } else {
        item.style.display = "none";
      }
    });


    emptyMsg.style.display = anyVisible ? "none" : "block";
  }

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter || "all";
      filterGallery(category);
    });
  });


  filterGallery("all");
});
