// === CẤU HÌNH ĐƯỜNG DẪN ===
const URL_TYPE = "./my_model/type_model/"; 

// KHAI BÁO BIẾN TOÀN CỤC
let modelType, webcam, labelContainer; 
let isPaused = false;
let loopId;

// CACHING: Lưu trữ model giai đoạn để không phải tải lại liên tục
let currentStageModel = null;
let currentStageModelPath = null; 
let failedStagePaths = new Set(); // Danh sách các đường dẫn bị lỗi (để không thử tải lại)

// === KHỞI ĐỘNG ===
async function init() {
    const webcamContainer = document.getElementById("webcam-container");
    const statusMessage = document.getElementById("status-message");

    // Reset giao diện
    if (webcamContainer) webcamContainer.innerHTML = "";
    document.getElementById("notes-container").style.display = "none";
    document.getElementById("nutrition-container").style.display = "none";
    if (statusMessage) statusMessage.innerText = "Đang tải Model Loại Quả...";

    try {
        // 1. Tải Model Loại Quả (BẮT BUỘC PHẢI CÓ)
        modelType = await tmImage.load(URL_TYPE + "model.json", URL_TYPE + "metadata.json");
        
        if (statusMessage) statusMessage.innerText = "Đang khởi động Camera...";

        // 2. Thiết lập Camera
        const flip = false; 
        webcam = new tmImage.Webcam(400, 400, flip);
        await webcam.setup({ facingMode: "environment" }); 
        await webcam.play();
        
        loopId = window.requestAnimationFrame(loop);

        // 3. Gắn Camera
        webcamContainer.appendChild(webcam.canvas);
        labelContainer = document.getElementById("label-container");
        document.querySelector("button[onclick='init()']").style.display = "none";
        document.getElementById("pauseButton").style.display = "inline-block";
        if (statusMessage) statusMessage.innerText = "";

    } catch (e) {
        console.error(e);
        if (statusMessage) statusMessage.innerText = "Lỗi nghiêm trọng: Không tìm thấy Model Loại Quả (type_model).";
    }
}

// === TẢI MODEL GIAI ĐOẠN (CÓ XỬ LÝ LỖI) ===
async function loadSpecificStageModel(path) {
    // Nếu đường dẫn này đã từng lỗi, bỏ qua ngay lập tức để tránh lag
    if (failedStagePaths.has(path)) return null;

    // Nếu model này đang dùng rồi thì trả về luôn
    if (path === currentStageModelPath && currentStageModel) {
        return currentStageModel; 
    }
    
    try {
        // Thử tải model
        const model = await tmImage.load(path + "model.json", path + "metadata.json");
        currentStageModel = model;
        currentStageModelPath = path;
        return currentStageModel;
    } catch (e) {
        console.warn("Không tìm thấy model giai đoạn tại:", path);
        // Đánh dấu đường dẫn này là hỏng để không thử lại nữa
        failedStagePaths.add(path); 
        return null;
    }
}

async function loop() {
    webcam.update();
    if (!isPaused) await predict();
    loopId = window.requestAnimationFrame(loop);
}

// === DỰ ĐOÁN THÔNG MINH (HIỂN THỊ TRƯỚC - TÍNH TOÁN SAU) ===
async function predict() {
    if (!modelType) return;
    
    // BƯỚC 1: Xác định Loại Quả
    const typePrediction = await modelType.predict(webcam.canvas);
    let bestType = typePrediction[0];
    for (let i = 1; i < typePrediction.length; i++) {
        if (typePrediction[i].probability > bestType.probability) {
            bestType = typePrediction[i];
        }
    }

    const fruitKey = bestType.className;
    const typeConfidence = bestType.probability;
    
    // Ngưỡng tin cậy 50%
    if (typeConfidence < 0.50) { 
        labelContainer.innerHTML = `<div style="color: gray;">Đang nhận dạng...</div>`;
        return;
    }

    const fruitData = FRUIT_DATA[fruitKey];

    // === QUAN TRỌNG: HIỂN THỊ LOẠI QUẢ NGAY LẬP TỨC ===
    // (Dù có lỗi ở bước sau thì người dùng vẫn thấy tên quả)
    let htmlLabel = `<div style="color: #007bff; font-size: 24px;">${fruitKey}</div>`;
    
    // Hiển thị dinh dưỡng chung ngay lập tức
    if (fruitData && fruitData.general_nutrition) {
        displayNutrition(fruitKey, fruitData.general_nutrition);
    } else {
        document.getElementById("nutrition-container").style.display = "none";
    }

    // Ẩn ghi chú cũ đi để tránh nhầm lẫn
    document.getElementById("notes-container").style.display = "none";

    // === BƯỚC 2: THỬ TÌM GIAI ĐOẠN CHI TIẾT ===
    
    // Trường hợp 1: Không có dữ liệu trong data.js
    if (!fruitData || !fruitData.stage_model_path) {
        htmlLabel += `<div style="font-size: 14px; color: orange;">(Chưa có dữ liệu chi tiết)</div>`;
        labelContainer.innerHTML = htmlLabel;
        return; // Dừng lại nhưng vẫn hiện tên quả
    }

    // Trường hợp 2: Thử tải model giai đoạn
    const specificStageModel = await loadSpecificStageModel(fruitData.stage_model_path);

    if (!specificStageModel) {
        // Lỗi 404 hoặc file hỏng -> Chỉ báo lỗi nhỏ, vẫn giữ tên quả
        htmlLabel += `<div style="font-size: 14px; color: gray;">(Chỉ nhận diện loại - File giai đoạn thiếu)</div>`;
        labelContainer.innerHTML = htmlLabel;
        return; 
    }

    // Trường hợp 3: Tải thành công -> Dự đoán chi tiết
    const specificStagePrediction = await specificStageModel.predict(webcam.canvas);
    let bestSpecificStage = specificStagePrediction[0];
    for (let i = 1; i < specificStagePrediction.length; i++) {
        if (specificStagePrediction[i].probability > bestSpecificStage.probability) {
            bestSpecificStage = specificStagePrediction[i];
        }
    }
    
    const specificClassName = bestSpecificStage.className;
    const classInfo = fruitData.classes[specificClassName];

    // CẬP NHẬT LẠI GIAO DIỆN VỚI THÔNG TIN ĐẦY ĐỦ
    if (classInfo) {
        labelContainer.innerHTML = `
            <div style="color: #007bff; font-size: 24px;">${fruitKey} - ${classInfo.display_name}</div>
            <div style="font-size: 16px; color: #555;">Độ tin cậy: ${(typeConfidence * 100).toFixed(1)}%</div>
        `;
        
        const notesContainer = document.getElementById("notes-container");
        notesContainer.innerHTML = `<strong>Ghi chú:</strong> ${classInfo.note}`;
        notesContainer.style.display = "block";
    } else {
        // Có model nhưng tên lớp không khớp data.js
        htmlLabel += `<div style="font-size: 14px; color: red;">(Lỗi dữ liệu: ${specificClassName})</div>`;
        labelContainer.innerHTML = htmlLabel;
    }
}

// Hàm hiển thị dinh dưỡng (Tách ra để dùng chung)
function displayNutrition(name, data) {
    const nutritionContainer = document.getElementById("nutrition-container");
    let nutritionHtml = `<h4>Dinh dưỡng (100g ${name})</h4><ul>`;
    data.forEach(item => {
        nutritionHtml += `<li>${item}</li>`;
    });
    nutritionHtml += "</ul>";
    nutritionContainer.innerHTML = nutritionHtml;
    nutritionContainer.style.display = "block";
}

function pauseCamera() {
    isPaused = !isPaused;
    document.getElementById("pauseButton").innerText = isPaused ? "Tiếp tục" : "Tạm dừng";
}

// Tự động điền gợi ý tìm kiếm
window.onload = function() {
    const dataList = document.getElementById('fruitList');
    if(typeof FRUIT_DATA !== 'undefined' && dataList) {
        for (const key in FRUIT_DATA) {
            const option = document.createElement('option');
            option.value = key;
            dataList.appendChild(option);
        }
    }
};

// Tra cứu thủ công
function manualSearch() {
    const input = document.getElementById('fruitInput').value.trim();
    const resultBox = document.getElementById('manual-result');
    resultBox.style.display = "none";
    
    if (!input) return;

    let foundKey = null;
    for (const key in FRUIT_DATA) {
        if (key.toLowerCase() === input.toLowerCase()) {
            foundKey = key;
            break;
        }
    }

    if (foundKey) {
        let htmlContent = `<h4>DINH DƯỠNG CỦA ${foundKey.toUpperCase()}</h4><ul>`;
        FRUIT_DATA[foundKey].general_nutrition.forEach(line => htmlContent += `<li>${line}</li>`);
        htmlContent += "</ul>";
        resultBox.innerHTML = htmlContent;
        resultBox.style.display = "block";
    } else {
        resultBox.innerHTML = `<span style="color: red;">Không tìm thấy "${input}".</span>`;
        resultBox.style.display = "block";
    }
}