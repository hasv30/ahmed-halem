// تأثير عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", () => {
    const tables = document.querySelectorAll("table");
    tables.forEach((table, index) => {
        setTimeout(() => {
            table.style.opacity = "1";
            table.style.transform = "scale(1)";
        }, 500 * index);
    });
});

// تأثير عند تمرير الماوس على الصفوف
const rows = document.querySelectorAll("tbody tr");
rows.forEach(row => {
    row.addEventListener("mouseenter", () => {
        row.style.backgroundColor = "#d1ecf1";
        row.style.transition = "background-color 0.3s ease";
    });
    row.addEventListener("mouseleave", () => {
        row.style.backgroundColor = "";
    });
});

// أنميشن العنوان الرئيسي
const title = document.querySelector("h1");
title.addEventListener("click", () => {
    title.style.color = "#ff5733";
    title.style.transition = "color 0.5s ease";
    setTimeout(() => {
        title.style.color = "#007bff";
    }, 1000);
});
