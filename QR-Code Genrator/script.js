let imgBox = document.getElementById("imgBox");
let qrImage = document.getElementById("qrImage");
let qrText = document.getElementById("qrText");
let downbtn = document.getElementById("download-btn");
let fileInput = document.getElementById("fileInput");

function generateQr() {
    let inputText = qrText.value;
    let file = fileInput.files[0]; // Get the selected file

    if (inputText.length > 0) {
        // If text is provided, generate QR for that text
        qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=";
        imgBox.classList.add("show-img");
        downbtn.style.display = "block";
    } else if (file) {
        // If file is provided, generate QR for file (either a URL or base64)
        handleFileForQR(file);
    } else {
        qrText.classList.add("error");
        setTimeout(() => {
            qrText.classList.remove("error");
        }, 1000);
    }
}

// Handle file input and generate QR code
function handleFileForQR(file) {
    let reader = new FileReader();
    
    reader.onload = function(e) {
        // Convert file to base64 format
        const fileData = e.target.result;
        qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + encodeURIComponent(fileData);
        imgBox.classList.add("show-img");
        downbtn.style.display = "block";
    };
    
    // Read the file as base64
    reader.readAsDataURL(file);
}

// Function to download the QR code as an image
function downloadQR() {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    const img = new Image();
    img.crossOrigin = 'Anonymous'; // Allow CORS for external images
    
    img.onload = function() {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        
        try {
            const dataUrl = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.href = dataUrl;
            link.download = `${qrText.value || 'QRCode'}.png`;
            link.click();
        } catch (error) {
            console.error('Error generating the data URL:', error);
        }
    };
    
    img.src = qrImage.src; // Set the QR code image URL
}

// Function to handle file input and generate QR code from file URL
function handleFileUpload() {
    // If a file is selected, trigger the QR generation
    if (fileInput.files.length > 0) {
        generateQr();
    }
}
