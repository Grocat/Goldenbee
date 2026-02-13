$(document).ready(function () {
  $(".grades_offered_main").owlCarousel({
    loop: true, // Loops the carousel
    margin: 20, // Margin between items
    autoplay: true, // Enables autoplay
    autoplayTimeout: 5000, // Autoplay duration
    nav: true, // Show navigation arrows
    dots: true, // Show navigation dots
    responsive: {
      0: {
        items: 1 // Show 1 item on mobile (screens less than 600px)
      },
      600: {
        items: 2 // Show 2 items on tablet (screens between 600px and 1000px)
      },
      1000: {
        items: 3 // Show 3 items on desktop (screens above 1000px)
      }
    }
  });
});


$(document).ready(function () {
  $(".faqs-container .faq-singular:first-child").addClass("active").children(".faq-answer").slideDown(); // Remove this line if you don't want the first item to be opened automatically.
  $(".faq-question").on("click", function () {
    if ($(this).parent().hasClass("active")) {
      $(this).next().slideUp();
      $(this).parent().removeClass("active");
      $(this).find("i").removeClass("rotate"); // Remove rotation class when closing
    } else {
      $(".faq-answer").slideUp();
      $(".faq-singular").removeClass("active");
      $(".faq-question i").removeClass("rotate"); // Remove rotation from all
      $(this).parent().addClass("active");
      $(this).next().slideDown();
      $(this).find("i").addClass("rotate"); // Add rotation class when opening
    }
  });
});


// Get elements
const video = document.getElementById("video-player");
const playButton = document.getElementById("play-button");

// Add play button event listener
playButton.addEventListener("click", function () {
  if (video.paused) {
    video.play();
    playButton.style.display = "none"; // Hide the custom play button when video starts playing
  }
});

// Show the play button when the video is paused
video.addEventListener("pause", function () {
  playButton.style.display = "block";
});

// Ensure play button appears if video is paused initially
if (video.paused) {
  playButton.style.display = "block";
}

// Function to animate the counter
function animateCounter(id, endValue, duration) {
  let startValue = 0;
  let range = endValue - startValue;
  let stepTime = Math.abs(Math.floor(duration / range));

  let counter = document.getElementById(id);
  let interval = setInterval(function () {
    startValue += 1;
    counter.textContent = startValue;

    if (startValue == endValue) {
      clearInterval(interval);
    }
  }, stepTime);
}

// Animate counters
animateCounter('experience-counter', 25, 3000);
animateCounter('students-counter', 2000, 3000);
animateCounter('success-rate-counter', 98, 3000);
// Tab functionality
const tabs = document.querySelectorAll('.tab');
const contentItems = document.querySelectorAll('.tab-content-item');

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => {
    // Remove 'active' class from all tabs and content items
    tabs.forEach(tab => tab.classList.remove('active'));
    contentItems.forEach(content => content.classList.remove('active'));

    // Add 'active' class to the clicked tab and corresponding content item
    tab.classList.add('active');
    contentItems[index].classList.add('active');
  });
});

$(document).ready(function () {
  // Initialize Owl Carousel for desktop only
  if ($(window).width() >= 768) {
    $('.awards-slider').owlCarousel({
      items: 1, // Show 1 image at a time
      loop: true, // Infinite loop
      margin: 10, // Space between items
      nav: true, // Enable navigation buttons
      navText: [
        '<img src="https://goldenbeeschool.edu.in/wp-content/uploads/2026/02/arrow-icon-left.avif" alt="Previous" />',
        '<img src="https://goldenbeeschool.edu.in/wp-content/uploads/2026/02/arrow-icon-right.avif" alt="Next" />'
      ],
      dots: true, // Enable pagination dots
      autoplay: true, // Enable autoplay
      autoplayTimeout: 3000, // Time between slides
      autoplayHoverPause: true // Pause autoplay on hover
    });
  }
});

$(document).ready(function () {
  $(".testimonial-carousel").owlCarousel({
    items: 1, // Show one item at a time
    loop: true,
    autoplay: true,
    autoplayTimeout: 5000, // Time between auto transitions
    autoplayHoverPause: true,
    dots: false, // Hide default dots
    nav: true, // Show navigation arrows
    navText: [
      '<img src="https://goldenbeeschool.edu.in/wp-content/uploads/2026/02/parent-icon-left.avif" alt="Previous" />',
      '<img src="https://goldenbeeschool.edu.in/wp-content/uploads/2026/02/parent-icon-right.avif" alt="Next" />'
    ], // Custom navigation icons
    margin: 20
  });
});