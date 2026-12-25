// 1. Mobile Navbar
const menuBtn = document.getElementById("menu-btn");
const menuIcon = document.getElementById("menu-icon");
const mobileMenu = document.getElementById("mobile-menu");

function toggleMobileMenu() {
  mobileMenu.classList.toggle("open");
  const isOpen = mobileMenu.classList.contains("open");
  menuIcon.className = isOpen ? "ph ph-x" : "ph ph-list";
}
menuBtn.addEventListener("click", toggleMobileMenu);

// 2. Hero Slider
const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".hero-dot");
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
  slides.forEach((s, i) => s.classList.toggle("active", i === index));
  dots.forEach((d, i) => d.classList.toggle("active", i === index));
  currentSlide = index;
}

function goToSlide(index) {
  showSlide(index);
  clearInterval(slideInterval);
  slideInterval = setInterval(() => {
    showSlide((currentSlide + 1) % slides.length);
  }, 5000);
}

slideInterval = setInterval(() => {
  showSlide((currentSlide + 1) % slides.length);
}, 5000);

// 3. Like Button
function likeFunction(btn) {
  const countEl = btn.querySelector(".numb");
  const iconEl = btn.querySelector("i");
  let count = parseInt(countEl.textContent, 10);
  const liked = btn.classList.toggle("liked");

  if (liked) {
    count += 1;
    iconEl.className = "ph-fill ph-heart";
  } else {
    count -= 1;
    iconEl.className = "ph ph-heart";
  }
  countEl.textContent = count;
}

// 4. Data Galeri per Semester
const semesterData = {
  1: {
    title: "SEMESTER 1",
    subtitle: "Awal perjalanan kelas SISE003 • 2025",
    photos: [
      "image/1.jpeg",
      "image/1.1.jpeg",
      "image/2.jpeg",
      "image/2.1.jpeg",
      "image/3.jpeg",
      "image/3.1.jpeg",
      "image/4.jpeg",
      "image/4.1.jpeg",
      "image/5.jpeg",
      "image/5.1.jpeg",
      "image/6.jpeg",
      "image/6.1.jpeg",
      "image/7.jpeg",
      "image/8.jpeg",
      "image/9.jpeg",
      "image/10.jpeg",
      "image/11.jpeg",
      "image/12.jpeg",
      "image/13.jpeg",
      "image/14.jpeg",
      "image/15.jpeg",
      "image/16.jpeg",
      "image/17.jpeg",
      "image/18.jpeg",
      "image/19.jpeg",
      "image/20.jpeg",
      "image/21.jpeg",
      "image/22.jpeg",
      "image/23.jpeg",
      "image/24.jpeg",
      "image/25.jpeg",
      "image/foto1.jpeg",
      "image/foto2.jpeg",
      "image/foto3.jpeg",
      "image/foto4.jpeg",
      "image/foto5.jpeg",
    ],
  },
  2: {
    title: "SEMESTER 2",
    subtitle: "Kebersamaan makin erat • 2026",
    photos: [
      "image/B1.jpeg",
      "image/B2.jpeg",
      "image/B3.jpeg",
      "image/B4.jpeg",
      "image/B5.jpeg",
      "image/B6.jpeg",
      "image/B7.jpeg",
      "image/B8.jpeg",
      "image/B9.jpeg",
      "image/B10.jpeg",
      "image/B11.jpeg",
      "image/B12.jpeg",
      "image/B13.jpeg",
      "image/B14.jpeg",
      "image/B15.jpeg",
      "image/B16.jpeg",
      "image/B17.jpeg",
      "image/B18.jpeg",
      "image/B19.jpeg",
      "image/B20.jpeg",
    ],
  },
//   3: {
//     title: "SEMESTER 3",
//     subtitle: "Tantangan & karya baru • 2026",
//     photos: [
//       "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&q=80",
//       "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
//       "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80",
//       "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=600&q=80",
//     ],
//   },
};

function openSemesterGallery(sem) {
  const data = semesterData[sem];
  if (!data) return;
  document.getElementById("modal-semester-title").textContent = data.title;
  document.getElementById("modal-semester-subtitle").textContent =
    data.subtitle;
  document.getElementById("modal-gallery-grid").innerHTML = data.photos
    .map(
      (src, i) => `
            <div class="modal-photo">
              <img src="${src}" alt="Foto ${data.title} #${i + 1}" />
              <div class="modal-photo-label">Foto #${i + 1}</div>
            </div>
          `,
    )
    .join("");
  document.getElementById("semester-modal").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeSemesterGallery() {
  document.getElementById("semester-modal").classList.remove("open");
  document.body.style.overflow = "";
}

// 5. Contact Toast
function handleContact(e) {
  e.preventDefault();
  const toast = document.getElementById("toast");
  document.getElementById("toast-message").textContent =
    "Terima kasih! Pesan Anda berhasil dikirim (Simulasi).";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
  e.target.reset();
}
