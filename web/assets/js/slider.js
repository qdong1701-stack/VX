const slider = document.querySelector(".slider");

if (slider) {
  const track = slider.querySelector(".track");
  const slides = slider.querySelectorAll(".slide");
  const prevBtn = slider.querySelector(".slider-btn.prev");
  const nextBtn = slider.querySelector(".slider-btn.next");
  const dotsBox = slider.querySelector(".dots");
  let index = 0;
  let timer;

  // Tạo chấm tròn theo số slide
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "dot";
    dot.setAttribute("aria-label", `Slide ${i + 1}`);
    dot.addEventListener("click", () => goTo(i));
    dotsBox.appendChild(dot);
  });
  const dots = dotsBox.querySelectorAll(".dot");

  // Chuyển tới slide i (vòng lặp: slide cuối -> slide đầu)
  function goTo(i) {
    index = (i + slides.length) % slides.length;
    track.scrollTo({ left: index * track.clientWidth, behavior: "smooth" });
  }

  function updateDots() {
    dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
  }

  // Cập nhật chấm khi người dùng kéo/vuốt trực tiếp
  track.addEventListener("scroll", () => {
    index = Math.round(track.scrollLeft / track.clientWidth);
    updateDots();
  });

  prevBtn.addEventListener("click", () => goTo(index - 1));
  nextBtn.addEventListener("click", () => goTo(index + 1));

  // Tự chạy mỗi 5 giây, dừng khi rê chuột vào
  function start() {
    stop();
    timer = setInterval(() => goTo(index + 1), 5000);
  }
  function stop() {
    clearInterval(timer);
  }
  slider.addEventListener("mouseenter", stop);
  slider.addEventListener("mouseleave", start);

  updateDots();
  start();
}
