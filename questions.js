const QUESTIONS = [
    // PHẦN I: 10 Câu Trắc nghiệm Lựa chọn (0.5 điểm/câu)
    {
        id: 1, type: 'mc', scoreValue: 0.5,
        question: "Cho hàm số $y=f(x)$ có bảng biến thiên như sau: <br><img src='q1.png' alt='Bảng biến thiên Câu 1' style='max-width: 90%; height: auto; margin: 10px 0;'><br> Hàm số đã cho đồng biến trên khoảng nào dưới đây?",
        options: ["(0;1)", "$(1;+\\infty)$", "$(-\\infty;1)$", "$(-1;0)$"],
        answer: "A"
    },
    {
        id: 2, type: 'mc', scoreValue: 0.5,
        question: "Cho hàm số $y=f(x)$ xác định với mọi $x\\in\\mathbb{R}$ và có bảng xét dấu $f'(x)$ như hình vẽ bên. <br><img src='q2.png' alt='Bảng xét dấu Câu 2' style='max-width: 90%; height: auto; margin: 10px 0;'><br> Hàm số nghịch biến trên khoảng nào dưới đây?",
        options: ["$(-4;+\\infty)$", "$(-5;-4)$", "$(-5;+\\infty)$", "$(-\\infty;-4)$"],
        answer: "A"
    },
    {
        id: 3, type: 'mc', scoreValue: 0.5,
        question: "Cho hàm số $y=x^3-2x^2+x+1$. Mệnh đề nào dưới đây đúng?",
        options: ["Hàm số nghịch biến trên $(1;+\\infty)$", "Hàm số nghịch biến trên $(\\frac{1}{3};1)$", "Hàm số nghịch biến trên $(-\\infty;\\frac{1}{3})$", "Hàm số đồng biến trên $(\\frac{1}{3};1)$"],
        answer: "B"
    },
    {
        id: 4, type: 'mc', scoreValue: 0.5,
        question: "Trong các hàm số sau, hàm số nào đồng biến trên R?",
        options: ["$y=-x^3-3x^2+1$", "$y=2x^3+x^2+2x+1$", "$y=-x^3+x^2-2x+1$", "$y=2x^3-3x^2-x+2$"],
        answer: "B" // Tự tính: y' = 6x^2 + 2x + 2 > 0
    },
    {
        id: 5, type: 'mc', scoreValue: 0.5,
        question: "Tọa độ điểm cực đại của đồ thị hàm số $y=\\frac{x^2+3x}{x-1}$ là:",
        options: ["$(-1;1)$", "$1$", "$-1$", "$(-3;0)$"],
        answer: "A"
    },
    {
        id: 6, type: 'mc', scoreValue: 0.5,
        question: "Cho hàm số $f(x)$ liên tục trên $[-1;5]$ và có đồ thị trên đoạn $[-1;5]$ như hình vẽ bên. <br><img src='q6.png' alt='Đồ thị hàm số Câu 6' style='max-width: 90%; height: auto; margin: 10px 0;'><br> Tổng giá trị lớn nhất và giá trị nhỏ nhất của hàm số $f(x)$ trên đoạn $[-1;2]$ bằng:",
        options: ["$-1$", "$4$", "$1$", "$2$"],
        answer: "A"
    },
    {
        id: 7, type: 'mc', scoreValue: 0.5,
        question: "Cho hàm số $y=f(x)$ liên tục trên R và có đồ thị như Hình 4. Phát biểu nào sau đây là đúng? <br><img src='q7.png' alt='Đồ thị Hình 4 Câu 7' style='max-width: 90%; height: auto; margin: 10px 0;'><br>",
        options: ["$x_{CT}=-1$, $x_{CD}=1$", "$x_{CT}=-3$, $x_{CD}=1$", "$x_{CT}=1$, $x_{CD}=-3$", "$x_{CT}=1$, $x_{CD}=-1$"],
        answer: "D"
    },
    {
        id: 8, type: 'mc', scoreValue: 0.5,
        question: "Cho hàm số $y=f(x)$ liên tục và có bảng biến thiên trên đoạn $[-1;3]$ như hình vẽ bên. <br><img src='q8.png' alt='Bảng biến thiên Câu 8' style='max-width: 90%; height: auto; margin: 10px 0;'><br> Khẳng định nào sau đây đúng?",
        options: ["$\\max_{[-1;3]}f(x)=f(0)$", "$\\max_{[-1;3]}f(x)=f(3)$", "$\\max_{[-1;3]}f(x)=f(2)$", "$\\max_{[-1;3]}f(x)=f(-1)$"],
        answer: "A"
    },
    {
        id: 9, type: 'mc', scoreValue: 0.5,
        question: "Cho hàm số $y=f(x)$ có bảng xét dấu đạo hàm như hình vẽ. Giá trị lớn nhất của hàm số $y=f(x)$ trên khoảng $(-1;+\\infty)$ bằng:",
        options: ["$f(1)$", "$f(-2)$", "$f(-1)$", "$f(0)$"],
        answer: "D"
    },
    {
        id: 10, type: 'mc', scoreValue: 0.5,
        question: "Cho hàm số có đồ thị như hình vẽ bên. <br><img src='q10.png' alt='Đồ thị hàm số Câu 10' style='max-width: 90%; height: auto; margin: 10px 0;'><br> Hỏi đồ thị trên có bao nhiêu đường tiệm cận?",
        options: ["4", "2", "3", "1"],
        answer: "C"
    },

    // PHẦN II: 5 Câu Đúng/Sai (Tối đa 1.0 điểm/câu)
    {
        id: 11, type: 'tf', scoreValue: 1.0,
        question: "Cho hàm số bậc ba $y=f(x)$ có đồ thị là đường cong như hình vẽ sau. <br><img src='q21.png' alt='Đồ thị hàm số Câu 21' style='max-width: 90%; height: auto; margin: 10px 0;'><br> Xét tính đúng sai của các mệnh đề sau:",
        subQuestions: [
            "a) Hàm số $y=f(x)$ đồng biến trên khoảng $(-\\infty;3)$",
            "b) Tổng giá trị cực đại và giá trị cực tiểu của hàm số là 2",
            "c) Hàm số $y=f(x)$ có hai cực trị trái dấu",
            "d) Phương trình đường thẳng qua 2 điểm cực trị của đồ thị hàm số $y=f(x)$ là $d:y=-3x$"
        ],
        answers: ["SAI", "ĐÚNG", "ĐÚNG", "SAI"]
    },
    {
        id: 12, type: 'tf', scoreValue: 1.0,
        question: "Cho hàm số $y=f(x)=x^3-6x^2+9x-1$. Xét tính đúng sai của các mệnh đề sau:",
        subQuestions: [
            "a) Giá trị lớn nhất của hàm số $f(x)$ trên đoạn [2;5] bằng 10",
            "b) Hàm số nghịch biến trên khoảng $(3;+\\infty)$",
            "c) Đạo hàm của hàm số $f(x)$ là $f'(x)=3x^2-12x+9$",
            "d) Hàm số đạt cực đại tại điểm $x=1$ và giá trị cực đại của hàm số bằng 3"
        ],
        answers: ["SAI", "SAI", "ĐÚNG", "ĐÚNG"]
    },
    {
        id: 13, type: 'tf', scoreValue: 1.0,
        question: "Cho đồ thị hàm số $y=\\frac{ax+4}{bx-2}(a,b\\in\\mathbb{R})$ có đồ thị như hình vẽ bên dưới. <br><img src='q23.png' alt='Đồ thị hàm số Câu 23' style='max-width: 90%; height: auto; margin: 10px 0;'><br> Xét tính đúng sai của các mệnh đề sau:",
        subQuestions: [
            "a) Tiệm cận đứng của đồ thị hàm số là $x=1$",
            "b) Tiệm cận ngang của đồ thị hàm số là $y=0$",
            "c) Giá trị của $T=a+2b$ là 2",
            "d) Hàm số nghịch biến trên $R\\backslash\\{1\\}$"
        ],
        answers: ["ĐÚNG", "SAI", "ĐÚNG", "SAI"]
    },
    {
        id: 14, type: 'tf', scoreValue: 1.0,
        question: "Cho hàm số $f(x)=\\frac{x^2+4x+2}{x+2}$. Xét tính đúng sai của các mệnh đề sau: <br><img src='q24.png' alt='Đồ thị hàm số Câu 24' style='max-width: 90%; height: auto; margin: 10px 0;'><br>",
        subQuestions: [
            "a) $f(x)=x+2-\\frac{2}{x+2}, \\forall x\\in(-\\infty;-2)\\cup(-2;+\\infty)$",
            "b) Đồ thị hàm số có tiệm cận đứng là đường $x=2$",
            "c) Đồ thị hàm số có đường tiệm cận xiên là $y=x+2$",
            "d) Hàm số đã cho có đồ thị hàm số như hình vẽ"
        ],
        answers: ["ĐÚNG", "SAI", "ĐÚNG", "ĐÚNG"]
    },
    {
        id: 15, type: 'tf', scoreValue: 1.0,
        question: "Cho hàm số $y=\\frac{x^2+2x+2}{x+1}$ có đồ thị (C). Gọi A, B lần lượt là điểm cực tiểu và điểm cực đại của (C). Xét tính đúng sai của các mệnh đề sau:",
        subQuestions: [
            "a) Tập xác định của hàm số là R",
            "b) Hàm số nghịch biến trên khoảng $(-2;0)$",
            "c) Tọa độ điểm $A(0;2)$, $B(-2;-2)$",
            "d) Khoảng cách giữa hai điểm cực trị là $AB=2\\sqrt{5}$"
        ],
        answers: ["SAI", "SAI", "ĐÚNG", "ĐÚNG"]
    }
];