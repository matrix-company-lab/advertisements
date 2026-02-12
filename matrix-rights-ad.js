(function() {
    // ==========================================
    // 1. إعدادات المحتوى (عدل هنا براحتك)
    // ==========================================
    const adConfig = {
        imageUrl: "https://placehold.co/600x400/png?text=Your+Ad+Here"
        targetUrl: "https://www.google.com",
        delayCloseBtn: 2000
    };

    // ==========================================
    // 2. كود التصميم (CSS)
    // ==========================================
    const cssStyles = `
        #my-overlay-ad {
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100%;
            background-color: rgba(0, 0, 0, 0.85);
            z-index: 100000;
            display: flex;
            justify-content: center;
            align-items: center;
            opacity: 0;
            transition: opacity 0.5s ease;
        }

        
        .ad-content-box {
            position: relative;
            max-width: 90%;
            max-height: 90%;
        }

        
        .ad-content-box img {
            max-width: 100%;
            max-height: 80vh; 
            border-radius: 10px;
            box-shadow: 0 0 20px rgba(255,255,255,0.1);
            cursor: pointer;
            display: block;
        }

        
        #ad-close-btn {
            position: absolute;
            top: -40px; 
            left: 0;
            background-color: #ff4757;
            color: white;
            border: none;
            width: 35px; height: 35px;
            border-radius: 50%;
            font-size: 18px;
            font-weight: bold;
            cursor: pointer;
            opacity: 0;
            pointer-events: none;
            transition: all 0.5s ease;
            box-shadow: 0 2px 5px rgba(0,0,0,0.3);
        }

        
        #ad-close-btn.visible {
            opacity: 1;
            top: -15px;
            pointer-events: auto;
        }

 
        @media (max-width: 600px) {
            #ad-close-btn {
                top: 10px;
                left: 10px;
            }
        }
    `;

    const htmlTemplate = `
        <div class="ad-content-box">
            <button id="ad-close-btn">✕ close</button>
            
            <a href="${adConfig.targetUrl}" target="_blank">
                <img src="${adConfig.imageUrl}" alt="Advertisement">
            </a>
        </div>
    `;

    
    const styleSheet = document.createElement("style");
    styleSheet.innerText = cssStyles;
    document.head.appendChild(styleSheet);

    const overlayDiv = document.createElement("div");
    overlayDiv.id = "my-overlay-ad";
    overlayDiv.innerHTML = htmlTemplate;
    document.body.appendChild(overlayDiv);

    setTimeout(() => {
        overlayDiv.style.opacity = "1";
    }, 100);

    const closeBtn = document.getElementById("ad-close-btn");

    setTimeout(() => {
        closeBtn.classList.add("visible");
    }, adConfig.delayCloseBtn);

    closeBtn.onclick = function() {
        overlayDiv.style.opacity = "0"; 
        setTimeout(() => {
            overlayDiv.remove();
        }, 500);
    };

})();
