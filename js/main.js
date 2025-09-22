const preloaderWrapper = document.querySelector(".preloader-wrapper");

window.addEventListener("load", function () {
  preloaderWrapper.classList.add("fade-out-animation");
});

// Dil Değiştirme Sistemi ve Mobil Menü
document.addEventListener('DOMContentLoaded', function() {
  const langButtons = document.querySelectorAll('.lang-btn');
  const elements = document.querySelectorAll('[data-tr]');
  
  // Varsayılan dil Türkçe
  let currentLang = 'tr';
  
  // Dil değiştirme fonksiyonu
  function changeLanguage(lang) {
    currentLang = lang;
    
    // Buton durumlarını güncelle
    langButtons.forEach(btn => {
      btn.classList.remove('active');
      if (btn.dataset.lang === lang) {
        btn.classList.add('active');
      }
    });
    
    // Tüm çok dilli elementleri güncelle
    elements.forEach(element => {
      const text = element.getAttribute(`data-${lang}`);
      if (text) {
        element.textContent = text;
      }
      
      // Placeholder'ları da güncelle
      const placeholder = element.getAttribute(`data-${lang}-placeholder`);
      if (placeholder) {
        element.placeholder = placeholder;
      }
    });
    
    // Dil tercihini localStorage'a kaydet
    localStorage.setItem('preferredLanguage', lang);
  }
  
  // Dil butonlarına event listener ekle
  langButtons.forEach(btn => {
    btn.addEventListener('click', function() {
      const lang = this.dataset.lang;
      changeLanguage(lang);
    });
  });
  
  // Sayfa yüklendiğinde kaydedilmiş dili yükle
  const savedLang = localStorage.getItem('preferredLanguage');
  if (savedLang && (savedLang === 'tr' || savedLang === 'en')) {
    changeLanguage(savedLang);
  }

  // Mobil Menü Toggle Fonksiyonu
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
      
      // Body scroll'u engelle/etkinleştir
      if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'auto';
      }
    });
    
    // Menü linklerine tıklandığında menüyü kapat
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
      });
    });
    
    // Ekran boyutu değiştiğinde menüyü kapat
    window.addEventListener('resize', function() {
      if (window.innerWidth > 933) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
    });

    // Touch device optimizasyonu
    if ('ontouchstart' in window) {
      // Touch device'larda hover efektlerini devre dışı bırak
      document.body.classList.add('touch-device');
      
      // Touch için hamburger menüye dokunma efekti ekle
      hamburger.addEventListener('touchstart', function() {
        this.style.transform = 'scale(0.95)';
      });
      
      hamburger.addEventListener('touchend', function() {
        this.style.transform = 'scale(1)';
      });
    }
  }
});