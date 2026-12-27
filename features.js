// यह स्क्रिप्ट YouTube के लेआउट को कस्टमाइज़ और क्लीन करेगी
setInterval(function() {
    // 1. YouTube Shorts टैब और शॉर्ट्स वीडियो को पूरी तरह छिपाना
    var shortsElements = document.querySelectorAll('a[href*="/shorts"], ytm-shorts-lockup-view-model, [aria-label="Shorts"]');
    shortsElements.forEach(function(el) {
        var parent = el.closest('ytm-rich-item-renderer') || el;
        parent.style.display = 'none';
    });

    // 2. एड-स्किपर (विज्ञापन अपने आप स्किप होना)
    var skipBtns = document.querySelectorAll('.ytp-ad-skip-button, .ytp-ad-skip-button-modern, .ytp-skip-ad-button');
    skipBtns.forEach(function(btn) { btn.click(); });

    // 3. अनस्किपबल विज्ञापन को तुरंत आगे बढ़ाना
    var video = document.querySelector('video');
    var adModule = document.querySelector('.ad-showing, .ytp-ad-player-overlay');
    if (adModule && video) {
        video.currentTime = video.duration || 999;
    }
}, 200);
