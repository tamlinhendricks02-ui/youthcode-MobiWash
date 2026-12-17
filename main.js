
loaded before querying elements
document.addEventListener("DOMContentLoaded", () => {
 
  const loginForm = document.getElementById("login-form");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");

  const errorModal = document.getElementById("error-modal");
  const closeModalBtn = document.getElementById("close-modal");

  const sidebar = document.querySelector(".sidebar");
  const toggleBtn = document.getElementById("sidebar-toggle");
  const navLinks = document.querySelectorAll(".sidebar .nav-link");

 
  const VALID_USERNAME = "admin";
  const VALID_PASSWORD = "password123";

  
  if (errorModal) {
    errorModal.classList.add("hidden");
    errorModal.style.display = "none";
  }

  function showErrorModal() {
    if (!errorModal) return;
    errorModal.classList.remove("hidden");
    errorModal.style.display = "flex"; 
  }

  function hideErrorModal() {
    if (!errorModal) return;
    errorModal.classList.add("hidden");
    errorModal.style.display = "none";
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", hideErrorModal);
  }

  if (errorModal) {
    errorModal.addEventListener("click", (event) => {
      if (event.target === errorModal) {
        hideErrorModal();
      }
    });
  }

 
  function validateCredentials(username, password) {
    return username === VALID_USERNAME && password === VALID_PASSWORD;
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
    
      event.preventDefault();

      const username = usernameInput ? usernameInput.value.trim() : "";
      const password = passwordInput ? passwordInput.value.trim() : "";

      if (validateCredentials(username, password)) {
        
        window.location.href = "index.html";
      } else {
        
        showErrorModal();
      }
    });
  }

 
  let isSidebarOpen = false;

  if (sidebar && toggleBtn) {
    
    sidebar.style.width = "50px";
    toggleBtn.style.transform = "rotate(0deg)";
    navLinks.forEach((link) => {
      link.style.opacity = "0";
      link.style.transition = "opacity 0.3s ease";
    });

    toggleBtn.addEventListener("click", () => {
      isSidebarOpen = !isSidebarOpen;

      
      sidebar.classList.toggle("open", isSidebarOpen);
      toggleBtn.classList.toggle("rotated", isSidebarOpen);

      if (isSidebarOpen) {
        
        sidebar.style.width = "272px";
        toggleBtn.style.transform = "rotate(90deg)";
        navLinks.forEach((link) => {
          link.style.opacity = "1";
        });
      } else {
        
        sidebar.style.width = "50px";
        toggleBtn.style.transform = "rotate(0deg)";
        navLinks.forEach((link) => {
          link.style.opacity = "0";
        });
      }
    });
  }
});
