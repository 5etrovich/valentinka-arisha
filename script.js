document.addEventListener('DOMContentLoaded', function () {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const body = document.body;

    noBtn.style.position = 'absolute';
    noBtn.style.right = '20px';
    noBtn.style.top = '0px';
    noBtn.style.left = 'auto';
    noBtn.style.zIndex = '10';

    let canTeleport = true;

    function teleportNoBtn(e) {
        if (!canTeleport) return;
        canTeleport = false;

        const buttonsContainer = document.querySelector('.buttons');
        const containerRect = buttonsContainer.getBoundingClientRect();

        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;

        const maxX = containerRect.width - btnWidth - 20;
        const maxY = containerRect.height - btnHeight - 10;

        const newX = Math.random() * maxX;
        const newY = Math.random() * maxY;

        noBtn.style.left = newX + 'px';
        noBtn.style.top = newY + 'px';
        noBtn.style.right = 'auto';

        setTimeout(() => {
            canTeleport = true;
        }, 100);
    }

    document.addEventListener('mousemove', function (e) {
        const btnRect = noBtn.getBoundingClientRect();
        const btnCenterX = btnRect.left + btnRect.width / 2;
        const btnCenterY = btnRect.top + btnRect.height / 2;

        const dx = e.clientX - btnCenterX;
        const dy = e.clientY - btnCenterY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 120) {
            teleportNoBtn(e);
        }
    });

    noBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        teleportNoBtn(e);
    });

    noBtn.addEventListener('mousedown', function (e) {
        e.preventDefault();
    });

    yesBtn.addEventListener('click', function () {
        yesBtn.disabled = true;
        yesBtn.innerHTML = '<i class="fas fa-heart"></i> УРА! 💖 <i class="fas fa-heart"></i>';
        yesBtn.style.background = 'linear-gradient(145deg, #4CAF50, #2E7D32)';
        yesBtn.style.border = '4px solid #2E7D32';

        noBtn.style.display = 'none';

        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                const heart = document.createElement('div');
                heart.innerHTML = '❤️';
                heart.style.position = 'fixed';
                heart.style.fontSize = (Math.random() * 25 + 20) + 'px';
                heart.style.color = `hsl(${Math.random() * 60 + 320}, 100%, 65%)`;
                heart.style.left = '50%';
                heart.style.top = '50%';
                heart.style.zIndex = '9999';
                heart.style.transform = 'translate(-50%, -50%) scale(0)';
                heart.style.opacity = '0';
                body.appendChild(heart);

                const angle = Math.random() * Math.PI * 2;
                const distance = Math.random() * 150 + 100;

                heart.animate([
                    {
                        transform: 'translate(-50%, -50%) scale(0)',
                        opacity: 0
                    },
                    {
                        transform: 'translate(-50%, -50%) scale(1.5)',
                        opacity: 1,
                        offset: 0.2
                    },
                    {
                        transform: 'translate(-50%, -50%) scale(1)',
                        opacity: 1,
                        offset: 0.3
                    },
                    {
                        transform: `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0.2)`,
                        opacity: 0
                    }
                ], {
                    duration: 1200,
                    easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
                }).onfinish = () => heart.remove();
            }, i * 40);
        }

        setTimeout(() => {
            const message = document.createElement('div');
            message.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(135deg, 
                    rgba(255, 182, 193, 0.95) 0%,
                    rgba(255, 105, 180, 0.9) 50%,
                    rgba(255, 20, 147, 0.95) 100%);
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                z-index: 10000;
                font-family: 'Dancing Script', cursive;
                text-align: center;
                padding: 20px;
            `;

            message.innerHTML = `
                <div style="
                    background: rgba(255, 255, 255, 0.95);
                    padding: 50px 30px;
                    border-radius: 25px;
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
                    border: 5px solid #ff4081;
                    max-width: 90%;
                ">
                    <h1 style="font-size: 4rem; color: #ff0066; margin-bottom: 20px;">
                        💖 Любимая 💖
                    </h1>
                    <p style="font-size: 2.5rem; color: #8a0035; margin-bottom: 30px;">
                        Ты сделала меня самым счастливым ❤️
                    </p>
                    <p style="font-size: 3rem; color: #ff1493; font-weight: bold;">
                        Приглашаю тебя на свидание в CHIKO ❤️
                    </p>
                </div>
            `;

            body.appendChild(message);

            message.addEventListener('click', function () {
                this.remove();
            });
        }, 1000);
    });
});