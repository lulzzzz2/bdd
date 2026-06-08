let inputPin = "";

/* ================= PIN ================= */

function tambahPin(angka) {

    if (inputPin.length < 6) {

        inputPin += angka;

        document.getElementById(
            "displayPin"
        ).innerHTML =
            "●".repeat(
                inputPin.length
            );
    }
}

function hapusPin() {

    inputPin =
        inputPin.slice(0, -1);

    document.getElementById(
        "displayPin"
    ).innerHTML =

        inputPin.length > 0
        ? "●".repeat(
            inputPin.length
          )
        : "----";
}

function cekPin() {

    if (
        inputPin === "300507"
    ) {

        document.getElementById(
            "pinScreen"
        ).style.display =
            "none";

        document.getElementById(
            "opening"
        ).style.display =
            "flex";

    } else {

        document.getElementById(
            "errorPin"
        ).innerHTML =
            "❌ PIN Salah!";

        inputPin = "";

        document.getElementById(
            "displayPin"
        ).innerHTML =
            "----";
    }
}

/* ================= BOOK ================= */

function bukaHalamanBuku() {

    document.getElementById(
        "opening"
    ).style.display =
        "none";

    document.getElementById(
        "bookPage"
    ).style.display =
        "flex";
}

function bukaBuku() {

    document.querySelector(
        ".book"
    ).classList.toggle(
        "open"
    );
}

function kembaliOpening() {

    document.getElementById(
        "bookPage"
    ).style.display =
        "none";

    document.getElementById(
        "opening"
    ).style.display =
        "flex";
}

/* ================= PHOTOBOOTH ================= */

let stream;
let facingMode =
    "user";

let photos = [];

const camera =
    document.getElementById(
        "camera"
    );

const canvas =
    document.getElementById(
        "canvas"
    );

async function bukaPhotobooth() {

    document.getElementById(
        "bookPage"
    ).style.display =
        "none";

    document.getElementById(
        "videoPage"
    ).style.display =
        "none";

    document.getElementById(
        "photoboothPage"
    ).style.display =
        "flex";

    startCamera();
}

async function startCamera() {

    if (stream) {

        stream.getTracks()
        .forEach(track =>
            track.stop()
        );
    }

    try {

        stream =
        await navigator
        .mediaDevices
        .getUserMedia({

            video: {
                facingMode:
                facingMode
            }

        });

        camera.srcObject =
            stream;

    } catch (error) {

        alert(
            "Kamera tidak bisa dibuka 😭"
        );
    }
}

function switchCamera() {

    facingMode =

        facingMode ===
        "user"

        ? "environment"
        : "user";

    startCamera();
}

/* ================= TIMER FOTO ================= */

function takePhoto() {

    if (
        photos.length >= 3
    ) return;

    const timer =
        document.getElementById(
            "timerText"
        );

    let seconds = 3;

    timer.style.display =
        "flex";

    timer.innerHTML =
        seconds;

    const countdown =
        setInterval(() => {

        seconds--;

        timer.innerHTML =
            seconds;

        if (
            seconds <= 0
        ) {

            clearInterval(
                countdown
            );

            timer.style.display =
                "none";

            capturePhoto();
        }

    }, 1000);
}

/* ================= AMBIL FOTO ================= */

function capturePhoto() {

    const ctx =
        canvas.getContext("2d");

    canvas.width =
        camera.videoWidth;

    canvas.height =
        camera.videoHeight;

    // hasil foto jangan mirror
    if (facingMode === "user") {

        ctx.save();

        ctx.scale(-1, 1);

        ctx.drawImage(
            camera,
            -canvas.width,
            0,
            canvas.width,
            canvas.height
        );

        ctx.restore();

    } else {

        ctx.drawImage(
            camera,
            0,
            0,
            canvas.width,
            canvas.height
        );
    }

    const image =
        canvas.toDataURL(
            "image/png"
        );

    photos.push(image);

    updatePhotoCount();

    if (photos.length === 3) {

        showPhotoStrip();
    }
}

/* ================= FOTO COUNT ================= */

function updatePhotoCount() {

    document.getElementById(
        "photoCount"
    ).innerHTML =

    `Foto:
    ${photos.length}
    / 3`;
}


/* ================= PHOTO STRIP ================= */
function showPhotoStrip() {

    const strip =
        document.getElementById(
            "photoStrip"
        );

    /* reset isi */
    strip.innerHTML = `

<div class="special-title">
    ✦ special photobooth ✦
</div>

<div class="doodle-left">
    ✧
</div>

<div class="doodle-right">
    ♡
</div>

`;



    /* FOTO 1–3 */
    photos.forEach((photo, i) => {

        const img =
            document.createElement(
                "img"
            );

        img.src = photo;

        const tilt =
            (i % 2 === 0)
            ? -1.5
            : 1.5;

        img.style.transform =
            `rotate(${tilt}deg)`;

        strip.appendChild(
            img
        );
    });











    /* FOOTER */
    const footer =
        document.createElement(
            "div"
        );

    footer.className =
        "photobooth-footer";

footer.innerHTML = `

<div class="birthday-bottom">

    <div class="balloon-doodle">
        🎈
    </div>

    <img src="face.png"
         class="mini-face">

    <div class="birthday-right">

        <h2 class="birthday-script">
           


        
        </h2>

        <h3 class="birthday-age">
           


        </h3>





           <div class="center-decor">

        <div class="center-balloon">
            🎈
        </div>

        <div class="center-cake">
            🎂
        </div>

    </div>

</div>

    </div>

    <div class="heart-line">
        ♡ ˚
    </div>

    <div class="gift-doodle">
        🎁
    </div>

    <div class="cake-doodle">
        🎂
    </div>

</div>

`;


    strip.appendChild(
        footer
    );

    /* tampilkan strip */
    strip.style.display =
        "flex";

    /* tombol save */
    const saveBtn =
        document.getElementById(
            "saveBtn"
        );

    saveBtn.style.display =
        "inline-block";

    saveBtn.onclick =
        downloadPhotoStrip;

    /* tombol retake */
    document.getElementById(
        "retakeBtn"
    ).style.display =
        "inline-block";

    /* tombol lanjut */
    document.getElementById(
        "nextVideoBtn"
    ).style.display =
        "inline-block";

    strip.scrollIntoView({
        behavior: "smooth"
    });
}

 /* ================= RETAKE PHOTO ================= */

function retakePhotos() {

    /* reset foto */
    photos = [];

    /* reset count */
    updatePhotoCount();

    /* hapus strip */
    const strip =
        document.getElementById(
            "photoStrip"
        );

    strip.innerHTML = "";

    strip.style.display =
        "none";

    /* hide tombol */
    document.getElementById(
        "saveBtn"
    ).style.display =
        "none";

    document.getElementById(
        "retakeBtn"
    ).style.display =
        "none";

    document.getElementById(
        "nextVideoBtn"
    ).style.display =
        "none";

    /* scroll balik ke kamera */
    document.querySelector(
        ".camera-box"
    ).scrollIntoView({

        behavior:
        "smooth"
    });
}
/* ================= DOWNLOAD ================= */

function downloadPhotoStrip() {

    const strip =
        document.getElementById(
            "photoStrip"
        );

    html2canvas(strip)
    .then(canvas => {

        const link =
            document.createElement(
                "a"
            );

        link.download =
            "ayyooed day.png";

        link.href =
            canvas.toDataURL(
                "image/png"
            );

        link.click();
    });
}

/* ================= VIDEO ================= */

function bukaVideo() {

    document.getElementById(
        "photoboothPage"
    ).style.display =
        "none";

    document.getElementById(
        "videoPage"
    ).style.display =
        "flex";

    const video =
        document.getElementById(
            "birthdayVideo"
        );

    video.currentTime = 0;

    video.muted = false;
    video.volume = 1;

    video.play();
}

/* ================= BACK BUTTON ================= */

function kembaliPhotobooth() {

    document.getElementById(
        "videoPage"
    ).style.display =
        "none";

    document.getElementById(
        "photoboothPage"
    ).style.display =
        "flex";
}

function kembaliBuku() {

    document.getElementById(
        "photoboothPage"
    ).style.display =
        "none";

    document.getElementById(
        "bookPage"
    ).style.display =
        "flex";
}

/* ================= FINISH ================= */

function selesaiWebsite() {

    alert(
        "cukup sekian terimakasih WOKOAKOWKWOKOAKO"
    );
}