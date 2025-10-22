// app.ts — TypeScript Image Gallery Filter
// Run after DOM loads
document.addEventListener("DOMContentLoaded", function () {
    var buttons = document.querySelectorAll(".filter-btn");
    var items = document.querySelectorAll(".gallery .item");
    var emptyMsg = document.getElementById("emptyMsg");
    // Update which button is active
    function setActive(button) {
        buttons.forEach(function (btn) { return btn.setAttribute("aria-pressed", "false"); });
        button.setAttribute("aria-pressed", "true");
    }
    // Filter gallery items by category
    function filterGallery(category) {
        var visibleCount = 0;
        items.forEach(function (item) {
            var _a;
            var categories = ((_a = item.dataset.category) === null || _a === void 0 ? void 0 : _a.split(" ")) || [];
            var show = category === "all" || categories.includes(category);
            if (show) {
                item.classList.remove("hidden");
                visibleCount++;
            }
            else {
                item.classList.add("hidden");
            }
        });
        emptyMsg.hidden = visibleCount > 0;
    }
    // Add click listeners to filter buttons
    buttons.forEach(function (button) {
        button.addEventListener("click", function () {
            var _a;
            var filter = (_a = button.dataset.filter) !== null && _a !== void 0 ? _a : "all";
            setActive(button);
            filterGallery(filter);
        });
    });
    // Initialize default view
    filterGallery("all");
});
