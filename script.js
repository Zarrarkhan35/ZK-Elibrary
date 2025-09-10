// ===== Borrow Form Modal =====
const form = document.getElementById("borrowForm");
if (form) {
  const modal = document.getElementById("confirmationModal");
  const closeBtn = document.querySelector(".close");
  const modalText = document.getElementById("modalText");

  form.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const book = document.getElementById("book").value;

    modalText.innerText = `${name}, you have successfully borrowed "${book}".`;
    modal.style.display = "flex";
    form.reset();
  });

  closeBtn.onclick = () => modal.style.display = "none";
  window.onclick = e => { if (e.target == modal) modal.style.display = "none"; }
}

// ===== Book Search =====
const searchInput = document.getElementById("searchInput");
if (searchInput) {
  const books = document.querySelectorAll(".book");
  searchInput.addEventListener("keyup", function() {
    const filter = searchInput.value.toLowerCase();
    books.forEach(book => {
      const title = book.querySelector("h3").innerText.toLowerCase();
      book.style.display = title.includes(filter) ? "block" : "none";
    });
  });
}

// ===== Auth Tabs =====
function showForm(formType) {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const buttons = document.querySelectorAll(".tab-btn");

  if (formType === "login") {
    loginForm.classList.remove("hidden");
    registerForm.classList.add("hidden");
    buttons[0].classList.add("active");
    buttons[1].classList.remove("active");
  } else {
    registerForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
    buttons[1].classList.add("active");
    buttons[0].classList.remove("active");
  }
}
