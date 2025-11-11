
document.addEventListener('DOMContentLoaded', () => {

    
    const songsWrapper = document.querySelector('.songs-wrapper');
    const rightArrow = document.querySelector('.scroll-arrow');
    const leftArrow = document.querySelector('.scroll-arrow-left');
    const scrollAmount = 500;
    
    if (rightArrow && songsWrapper) {
        rightArrow.addEventListener('click', () => {
            songsWrapper.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
    }
    if (leftArrow && songsWrapper) {
        leftArrow.addEventListener('click', () => {
            songsWrapper.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
    }

    const albumsWrapper = document.querySelector('.albums-wrapper');
    const albumRightArrow = document.querySelector('.album-scroll-arrow-right');
    const albumLeftArrow = document.querySelector('.album-scroll-arrow-left');
    const albumScrollAmount = 500;
    if (albumRightArrow && albumsWrapper) {
        albumRightArrow.addEventListener('click', () => {
            albumsWrapper.scrollBy({ left: albumScrollAmount, behavior: 'smooth' });
        });
    }
    if (albumLeftArrow && albumsWrapper) {
        albumLeftArrow.addEventListener('click', () => {
            albumsWrapper.scrollBy({ left: -albumScrollAmount, behavior: 'smooth' });
        });
    }
    
    
    // 2. API INTEGRATION
   
    
    const quoteContent = document.getElementById('quote-content');

 async function getQuote() {
        if (!quoteContent) return; 

        try {
             
            const response = await fetch('https://api.adviceslip.com/advice');
            
            if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
            
            const data = await response.json(); 
            
            const adviceText = data.slip.advice;

            
            quoteContent.innerHTML = `
                <blockquote class="blockquote mb-0">
                    <p class="mb-0 fs-5">${adviceText}</p>
                    <footer class="blockquote-footer text-end mt-2 text-white-50">
                        <cite title="Source Title">Anonymously</cite> 
                    </footer>
                </blockquote>
            `;
            console.log("API Success: Advice Quote loaded."); 

        } catch (error) {
            console.error('API Fetch Error:', error);
            
            quoteContent.innerHTML = '<p class="text-danger">Could not load quote (Fallback Failed).</p>';
        }
    }
    
    getQuote();
});



$(document).ready(function() {
    
    
    const track = $('.artist-track');
    track.append(track.children().clone(true));
    track.append(track.children().clone(true)); 

    $('.artist-scroller').hover(
        function() {
            track.addClass('is-paused'); 
        },
        function() {
            track.removeClass('is-paused'); 
        }
    );

    
    $('.album-card').hover(
        function() {
            $(this).find('.album-overlay').fadeIn(300);
        },
        function() {
            $(this).find('.album-overlay').fadeOut(300); 
        }
    );
});

// 
// Dark/Light Mode Toggle 
// 

document.addEventListener('DOMContentLoaded', () => {

    
    const themeSwitch = document.getElementById('theme-switch');
    const themeIcon = document.getElementById('theme-icon');
    
    
    const currentTheme = localStorage.getItem('theme');
    
    if (currentTheme) {
        document.body.classList.add(currentTheme); 
        
        
        if (currentTheme === 'light-theme') {
            themeSwitch.checked = true;
            themeIcon.textContent = '☀️'; 
        } else {
             themeIcon.textContent = '🌙'; 
        }
    } else {
        
        document.body.classList.add('dark-theme');
    }

    
    if (themeSwitch) {
        themeSwitch.addEventListener('change', () => {
            if (themeSwitch.checked) {
                
                document.body.classList.remove('dark-theme');
                document.body.classList.add('light-theme');
                localStorage.setItem('theme', 'light-theme');
                themeIcon.textContent = '☀️';
            } else {
                
                document.body.classList.remove('light-theme');
                document.body.classList.add('dark-theme');
                localStorage.setItem('theme', 'dark-theme');
                themeIcon.textContent = '🌙';
            }
        });
    }

    
});