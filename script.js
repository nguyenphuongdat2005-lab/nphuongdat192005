// Hiệu ứng log thông báo khi truy cập link
const links = document.querySelectorAll(".link-card");

links.forEach((link) => {
  link.addEventListener("click", (e) => {
    const platform = link.querySelector("span").innerText;
    console.log(`Đang chuyển hướng đến: ${platform}`);
  });
});

// Hiệu ứng hiện dần các thẻ khi vào trang
window.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".link-card");
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, 100 * index);
  });
});
