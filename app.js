// Page initialization
function openPage() {
  // animates the Navbar and sets the page to home
  gsap.from("#navbar", { yPercent: -100, duration: 0.5, onComplete: showPage('home')});
  // set Alert on submit button
  document.getElementById("btnSubmit").onclick = function() {
    var firstName = document.getElementById("fname").value;
    var message = "Thanks for the coffee " + firstName + "!";
    alert(message); 
  };
  // Set Project modal click listeners
  const modalBtns = document.querySelectorAll(".modal-btn");
  const closeBtns = document.querySelectorAll(".close-btn");

  modalBtns.forEach((button) => {
    button.addEventListener("click", function () {
      const modal = document.getElementById(button.id + '-modal');
      modal.classList.add("modal-open");
    });
  });

  closeBtns.forEach((button) => {
    button.addEventListener("click", function () {
      const buttonId = document.getElementById(button.id).id;
      const modalId = buttonId.substring(0, buttonId.length - 4);
      const modal = document.getElementById(modalId + '-modal');
      modal.classList.remove("modal-open");
    });
  });
}

// hides all content and removes active class from navbar link
function hideContent() {
  // get all page content
  const pages = document.querySelectorAll('.page');
  // get all nav links
  const tabs = document.querySelectorAll('.nav-link');
  // remove active class from nav-link
  tabs.forEach(tab => tab.classList.remove('active'));
  // set all content to display: none 
  pages.forEach(page => page.classList.replace('d-block','d-none'));
}

function showContent(pageId) {
  // find element selected on navbar click
  const selectedPage = document.getElementById(pageId);
  // find nav-link selected by navbar click
  const selectedTab = document.getElementById('tab-' + pageId);
  // set selected content to display: block so it is visible
  selectedPage.classList.replace('d-none', 'd-block');
  // set selected nav-link to active
  selectedTab.classList.add('active');
}

function showPage(pageId) {
  // animate opacity to 0 to fade content out
  gsap.to('#main', { opacity: 0, duration: 0.3, onComplete: hideContent });
  // animate opacity to 1 to fade content in
  gsap.to('#main', { opacity: 1, duration: 0.3, delay: 0.3, onStart: () => showContent(pageId)});
}