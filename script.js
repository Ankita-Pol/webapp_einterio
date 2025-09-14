document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("heroVideo");
  const playBtn = document.getElementById("playBtn");

  playBtn.addEventListener("click", () => {
    video.play();
    playBtn.style.display = "none"; 
  });

  video.addEventListener("ended", () => {
    playBtn.style.display = "block";
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const questions = document.querySelectorAll(".faq-question");

  questions.forEach(q => {
    q.addEventListener("click", () => {
      const answer = q.nextElementSibling;
      answer.style.display = answer.style.display === "block" ? "none" : "block";
    });
  });
});
