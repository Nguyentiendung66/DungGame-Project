// script.js (Phiên bản Đã Sửa Lỗi Hiển Thị Công Thức Toán Học)
let currentQuestionIndex = 0;
let score = 0;
let timeRemaining = 30 * 60; // 30 phút * 60 giây
let timerInterval;
let playerName = "";
let playerAnswers = JSON.parse(localStorage.getItem('playerAnswers')) || Array(QUESTIONS.length).fill(null);
let leaderboardData = JSON.parse(localStorage.getItem('mathGameLeaderboard')) || [];

const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const resultScreen = document.getElementById('result-screen');
const startButton = document.getElementById('start-button');
const nextButton = document.getElementById('next-button');
const prevButton = document.getElementById('prev-button');
const questionCounter = document.getElementById('question-counter');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const tfContainer = document.getElementById('tf-container');
const feedbackElement = document.getElementById('feedback');
const timerElement = document.getElementById('timer');
const finalPlayerName = document.getElementById('final-player-name');
const scoreDisplay = document.getElementById('score-display');
const leaderboardContent = document.getElementById('leaderboard-content');

// --- CẤU HÌNH ÂM THANH ---
const bgMusic = new Audio('bg_music.mp3');
const winSound = new Audio('win.mp3');
const loseSound = new Audio('lose.mp3');

// Vô hiệu hóa/Tắt tiếng âm thanh nếu không tìm thấy file
bgMusic.onerror = () => { console.warn("Không tìm thấy bg_music.mp3"); };
winSound.onerror = () => { console.warn("Không tìm thấy win.mp3"); };
loseSound.onerror = () => { console.warn("Không tìm thấy lose.mp3"); };

// --- LOGIC TÍNH ĐIỂM PHẦN II (Đúng/Sai) ---
function calculateTFScore(correctCount) {
    if (correctCount === 4) return 1.0;
    if (correctCount === 3) return 0.5;
    if (correctCount === 2) return 0.25;
    if (correctCount === 1) return 0.1;
    return 0.0;
}

// --- HÀM XỬ LÝ GAME ---

function startGame() {
    playerName = document.getElementById('player-name').value.trim();
    if (!playerName) {
        alert("Vui lòng nhập tên người chơi!");
        return;
    }

    // Bắt đầu nhạc nền
    bgMusic.loop = true;
    bgMusic.volume = 0.3; // Giảm âm lượng nhạc nền
    bgMusic.play().catch(e => console.log("Không thể phát nhạc nền:", e));

    startScreen.classList.remove('active');
    gameScreen.classList.add('active');

    // Khởi tạo trạng thái game
    currentQuestionIndex = 0;
    score = 0;
    timeRemaining = 30 * 60; // 30 phút
    playerAnswers = Array(QUESTIONS.length).fill(null);
    localStorage.setItem('playerAnswers', JSON.stringify(playerAnswers));

    startTimer();
    loadQuestion(currentQuestionIndex);
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeRemaining--;
        let minutes = Math.floor(timeRemaining / 60);
        let seconds = timeRemaining % 60;
        timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            endGame(true); // Kết thúc game khi hết giờ
        }
    }, 1000);
}

function loadQuestion(index) {
    const q = QUESTIONS[index];
    questionCounter.textContent = `Câu ${index + 1}/${QUESTIONS.length}`;
    
    // Tải nội dung câu hỏi
    questionText.innerHTML = q.question;
    
    optionsContainer.innerHTML = '';
    tfContainer.innerHTML = '';
    feedbackElement.textContent = '';
    
    // Cập nhật nút điều hướng
    prevButton.disabled = index === 0;
    nextButton.textContent = index === QUESTIONS.length - 1 ? "KẾT THÚC" : "Câu Tiếp theo »";
    nextButton.disabled = false; // Luôn cho phép chuyển câu hỏi

    if (q.type === 'mc') {
        loadMCOptions(q);
    } else if (q.type === 'tf') {
        loadTFOptions(q);
    }
    
    // RENDER MATHJAX: Gọi MathJax sau khi tất cả nội dung đã được chèn vào DOM
    MathJax.Hub.Queue(["Typeset", MathJax.Hub, "question-area"]);
}

function loadMCOptions(q) {
    optionsContainer.style.display = 'grid';
    tfContainer.style.display = 'none';

    q.options.forEach((option, i) => {
        const optionBtn = document.createElement('button');
        optionBtn.classList.add('option-btn');
        // Sử dụng innerHTML để MathJax xử lý công thức trong tùy chọn
        optionBtn.innerHTML = `${String.fromCharCode(65 + i)}. ${option}`;
        
        // Gán hàm xử lý sự kiện
        optionBtn.onclick = () => handleMCAnswer(q, optionBtn, i);

        // Khôi phục trạng thái đã chọn nếu có
        const userAnswer = playerAnswers[currentQuestionIndex];
        if (userAnswer === option) {
            optionBtn.classList.add('selected');
        }

        optionsContainer.appendChild(optionBtn);
    });
}

function loadTFOptions(q) {
    optionsContainer.style.display = 'none';
    tfContainer.style.display = 'block';

    q.subQuestions.forEach((subQText, i) => {
        const row = document.createElement('div');
        row.classList.add('tf-row');
        // Sử dụng innerHTML để MathJax xử lý công thức trong ý nhỏ
        row.innerHTML = `<span class="tf-question">${String.fromCharCode(97 + i)}) ${subQText}</span>`;

        const options = document.createElement('div');
        options.classList.add('tf-options');

        ['ĐÚNG', 'SAI'].forEach(choice => {
            const btn = document.createElement('span');
            btn.classList.add('tf-option-btn');
            btn.textContent = choice;
            btn.onclick = () => handleTFAnswer(q, i, choice, btn);

            // Khôi phục trạng thái đã chọn
            const userAnswer = playerAnswers[currentQuestionIndex] || Array(4).fill(null);
            if (userAnswer[i] === choice) {
                btn.classList.add(`tf-selected-${choice}`);
            }

            options.appendChild(btn);
        });

        row.appendChild(options);
        tfContainer.appendChild(row);
    });
}

function handleMCAnswer(q, selectedBtn, index) {
    // Xóa lựa chọn cũ
    Array.from(optionsContainer.children).forEach(btn => btn.classList.remove('selected'));
    
    // Cập nhật lựa chọn mới
    selectedBtn.classList.add('selected');
    // Lưu nội dung HTML của đáp án để so sánh chính xác sau khi MathJax render (Bỏ qua ký tự A. B. C. D.)
    const answerText = selectedBtn.innerHTML.substring(3).trim(); 
    playerAnswers[currentQuestionIndex] = q.options[index]; // Lưu đáp án gốc để so sánh dễ hơn
    localStorage.setItem('playerAnswers', JSON.stringify(playerAnswers));
    
    // (Kiểm tra và phản hồi sẽ được thực hiện khi chuyển câu)
}

function handleTFAnswer(q, subQIndex, choice, selectedBtn) {
    const parentOptions = selectedBtn.parentNode;
    
    // Xóa lựa chọn cũ
    Array.from(parentOptions.children).forEach(btn => {
        btn.classList.remove('tf-selected-ĐÚNG');
        btn.classList.remove('tf-selected-SAI');
    });

    // Cập nhật lựa chọn mới
    selectedBtn.classList.add(`tf-selected-${choice}`);
    
    // Cập nhật mảng đáp án
    let currentTFAnswer = playerAnswers[currentQuestionIndex] || Array(4).fill(null);
    currentTFAnswer[subQIndex] = choice;
    playerAnswers[currentQuestionIndex] = currentTFAnswer;
    localStorage.setItem('playerAnswers', JSON.stringify(playerAnswers));
    
    // (Kiểm tra và phản hồi sẽ được thực hiện khi chuyển câu)
}

function checkAndScoreAnswers() {
    score = 0;
    QUESTIONS.forEach((q, index) => {
        const userAnswer = playerAnswers[index];
        
        if (q.type === 'mc' && userAnswer !== null) {
            // Tìm index của đáp án người chơi chọn trong mảng options gốc
            const chosenIndex = q.options.indexOf(userAnswer);
            const chosenLetter = String.fromCharCode(65 + chosenIndex);

            if (chosenLetter === q.answer) {
                score += q.scoreValue;
            }
        } 
        else if (q.type === 'tf' && userAnswer !== null) {
            let correctCount = 0;
            q.answers.forEach((correct, subIndex) => {
                if (userAnswer[subIndex] === correct) {
                    correctCount++;
                }
            });
            score += calculateTFScore(correctCount);
        }
    });
}

function nextQuestion() {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
        currentQuestionIndex++;
        loadQuestion(currentQuestionIndex);
    } else {
        endGame(false);
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion(currentQuestionIndex);
    }
}

function endGame(isTimeout) {
    clearInterval(timerInterval);
    bgMusic.pause();
    bgMusic.currentTime = 0; // Tắt nhạc nền

    // Tính điểm lần cuối
    checkAndScoreAnswers();
    
    // Cập nhật giao diện kết quả
    gameScreen.classList.remove('active');
    resultScreen.classList.add('active');

    finalPlayerName.textContent = playerName;
    // Làm tròn điểm số và hiển thị
    const finalScoreValue = Math.round(score * 100) / 100; // Làm tròn 2 chữ số thập phân
    scoreDisplay.textContent = finalScoreValue.toFixed(2);

    // Lưu điểm vào bảng xếp hạng
    leaderboardData.push({ name: playerName, score: finalScoreValue, time: (30 * 60) - timeRemaining, date: new Date().toLocaleString() });
    leaderboardData.sort((a, b) => b.score - a.score || a.time - b.time); // Sắp xếp theo điểm, sau đó theo thời gian
    localStorage.setItem('mathGameLeaderboard', JSON.stringify(leaderboardData));

    renderLeaderboard();
    
    // Hiển thị thông báo nếu hết giờ
    if (isTimeout) {
        alert("Hết giờ làm bài! Bài làm của bạn đã được ghi nhận.");
    }
}

function renderLeaderboard() {
    leaderboardContent.innerHTML = '';
    leaderboardData.slice(0, 10).forEach((item, index) => { // Hiển thị 10 người đứng đầu
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('leaderboard-item');
        itemDiv.innerHTML = `
            <span>${index + 1}. ${item.name}</span>
            <span>${item.score.toFixed(2)} điểm</span>
        `;
        leaderboardContent.appendChild(itemDiv);
    });
}

// --- GÁN SỰ KIỆN ---
startButton.addEventListener('click', startGame);
nextButton.addEventListener('click', nextQuestion);
prevButton.addEventListener('click', prevQuestion);

// Khởi tạo bảng xếp hạng khi load lần đầu
document.addEventListener('DOMContentLoaded', renderLeaderboard);