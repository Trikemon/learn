window.datasets = window.datasets || {};
window.mathSubsets = window.mathSubsets || {};

// General mathematics terminology dataset
window.datasets.mathematics = [
  { en: "Addition", vi: "Phép cộng", icon: "" },
  { en: "Subtraction", vi: "Phép trừ", icon: "" },
  { en: "Multiplication", vi: "Phép nhân", icon: "" },
  { en: "Division", vi: "Phép chia", icon: "" },
  { en: "Plus", vi: "Dấu cộng", icon: "" },
  { en: "Minus", vi: "Dấu trừ", icon: "" },
  { en: "Times", vi: "Nhân với", icon: "" },
  { en: "Divided By", vi: "Chia cho", icon: "" },
  { en: "Equals", vi: "Bằng nhau", icon: "" },
  { en: "Not Equal", vi: "Không bằng / Khác nhau", icon: "" },
  { en: "Greater Than", vi: "Lớn hơn", icon: "" },
  { en: "Less Than", vi: "Bé hơn", icon: "" },
  { en: "Percent", vi: "Phần trăm", icon: "" },
  { en: "Fraction", vi: "Phân số", icon: "" },
  { en: "Numerator", vi: "Tử số", icon: "" },
  { en: "Denominator", vi: "Mẫu số", icon: "" },
  { en: "Decimal", vi: "Số thập phân", icon: "" },
  { en: "Decimal Point", vi: "Dấu phẩy thập phân", icon: "" },
  { en: "Equation", vi: "Phương trình", icon: "" },
  { en: "Formula", vi: "Công thức toán học", icon: "" },
  { en: "Variable", vi: "Biến số", icon: "" },
  { en: "Constant", vi: "Hằng số", icon: "" },
  { en: "Integer", vi: "Số nguyên", icon: "" },
  { en: "Natural Number", vi: "Số tự nhiên", icon: "" },
  { en: "Positive Number", vi: "Số dương", icon: "" },
  { en: "Negative Number", vi: "Số âm", icon: "" },
  { en: "Even Number", vi: "Số chẵn", icon: "" },
  { en: "Odd Number", vi: "Số lẻ", icon: "" },
  { en: "Prime Number", vi: "Số nguyên tố", icon: "" },
  { en: "Composite Number", vi: "Hợp số", icon: "" },
  { en: "Infinity", vi: "Vô cực", icon: "" },
  { en: "Square Root", vi: "Căn bậc hai", icon: "" },
  { en: "Cube Root", vi: "Căn bậc ba", icon: "" },
  { en: "Exponent / Power", vi: "Lũy thừa / Số mũ", icon: "" },
  { en: "Square", vi: "Hình vuông", icon: "" },
  { en: "Rectangle", vi: "Hình chữ nhật", icon: "" },
  { en: "Triangle", vi: "Hình tam giác", icon: "" },
  { en: "Circle", vi: "Hình tròn", icon: "" },
  { en: "Oval", vi: "Hình bầu dục", icon: "" },
  { en: "Rhombus", vi: "Hình thoi", icon: "" },
  { en: "Trapezoid", vi: "Hình thang", icon: "" },
  { en: "Parallelogram", vi: "Hình bình hành", icon: "" },
  { en: "Pentagon", vi: "Hình ngũ giác", icon: "" },
  { en: "Hexagon", vi: "Hình lục giác", icon: "" },
  { en: "Heptagon", vi: "Hình thất giác", icon: "" },
  { en: "Octagon", vi: "Hình bát giác", icon: "" },
  { en: "Cube", vi: "Hình lập phương", icon: "" },
  { en: "Sphere", vi: "Hình cầu", icon: "" },
  { en: "Cylinder", vi: "Hình trụ", icon: "" },
  { en: "Cone", vi: "Hình nón", icon: "" },
  { en: "Pyramid", vi: "Hình chóp (kim tự tháp)", icon: "" },
  { en: "Prism", vi: "Hình lăng kính", icon: "" },
  { en: "Angle", vi: "Góc", icon: "" },
  { en: "Right Angle", vi: "Góc vuông (90 độ)", icon: "" },
  { en: "Acute Angle", vi: "Góc nhọn (< 90 độ)", icon: "" },
  { en: "Obtuse Angle", vi: "Góc tù (> 90 độ)", icon: "" },
  { en: "Straight Angle", vi: "Góc bẹt (180 độ)", icon: "" },
  { en: "Degree", vi: "Độ (đo góc)", icon: "" },
  { en: "Radius", vi: "Bán kính đường tròn", icon: "" },
  { en: "Diameter", vi: "Đường kính đường tròn", icon: "" },
  { en: "Circumference", vi: "Chu vi hình tròn", icon: "" },
  { en: "Perimeter", vi: "Chu vi hình học", icon: "" },
  { en: "Area", vi: "Diện tích", icon: "" },
  { en: "Volume", vi: "Thể tích", icon: "" },
  { en: "Length", vi: "Chiều dài", icon: "" },
  { en: "Width", vi: "Chiều rộng", icon: "" },
  { en: "Height", vi: "Chiều cao", icon: "" },
  { en: "Depth", vi: "Độ sâu", icon: "" },
  { en: "Distance", vi: "Khoảng cách", icon: "" },
  { en: "Weight", vi: "Khối lượng / Cân nặng", icon: "" },
  { en: "Mass", vi: "Khối lượng", icon: "" },
  { en: "Average", vi: "Trung bình cộng", icon: "" },
  { en: "Median", vi: "Trung vị", icon: "" },
  { en: "Mode", vi: "Mốt (giá trị phổ biến)", icon: "" },
  { en: "Probability", vi: "Xác suất", icon: "" },
  { en: "Statistics", vi: "Thống kê học", icon: "" },
  { en: "Graph", vi: "Đồ thị", icon: "" },
  { en: "Chart", vi: "Biểu đồ", icon: "" },
  { en: "Bar Chart", vi: "Biểu đồ cột", icon: "" },
  { en: "Pie Chart", vi: "Biểu đồ hình quạt tròn", icon: "" },
  { en: "Line Graph", vi: "Biểu đồ đường", icon: "" },
  { en: "Table Data", vi: "Bảng dữ liệu", icon: "" },
  { en: "Axis", vi: "Trục tọa độ", icon: "" },
  { en: "X-Axis", vi: "Trục hoành (trục X)", icon: "" },
  { en: "Y-Axis", vi: "Trục tung (trục Y)", icon: "" },
  { en: "Origin", vi: "Gốc tọa độ (0,0)", icon: "" },
  { en: "Coordinates", vi: "Tọa độ điểm", icon: "" },
  { en: "Ratio", vi: "Tỉ lệ số học", icon: "" },
  { en: "Proportion", vi: "Tỉ lệ thức", icon: "" },
  { en: "Symmetry", vi: "Tính đối xứng", icon: "" },
  { en: "Parallel Lines", vi: "Hai đường thẳng song song", icon: "" },
  { en: "Perpendicular Lines", vi: "Hai đường vuông góc", icon: "" },
  { en: "Intersection", vi: "Giao điểm", icon: "" },
  { en: "Tangent", vi: "Tiếp tuyến", icon: "" },
  { en: "Diagonal", vi: "Đường chéo", icon: "" },
  { en: "Hypotenuse", vi: "Cạnh huyền tam giác vuông", icon: "" },
  { en: "Vertex", vi: "Đỉnh hình học", icon: "" },
  { en: "Pitch", vi: "Cạnh hình học", icon: "" },
  { en: "Face Geometry", vi: "Mặt hình học", icon: "" },
  { en: "Remainder", vi: "Số dư phép chia", icon: "" }
];

// 1. Addition Table (100 items)
window.mathSubsets.addition = (function() {
  const list = [];
  for (let i = 1; i <= 10; i++) {
    for (let j = 1; j <= 10; j++) {
      const sum = i + j;
      list.push({
        en: String(sum),
        vi: `${i} + ${j} =`,
        speech: `${i} plus ${j} equals ${sum}`,
        icon: ""
      });
    }
  }
  return list;
})();

// 2. Subtraction Table (100 items)
window.mathSubsets.subtraction = (function() {
  const list = [];
  for (let i = 1; i <= 10; i++) {
    for (let j = 1; j <= 10; j++) {
      const top = i + j;
      list.push({
        en: String(j),
        vi: `${top} - ${i} =`,
        speech: `${top} minus ${i} equals ${j}`,
        icon: ""
      });
    }
  }
  return list;
})();

// 3. Multiplication Table (100 items)
window.mathSubsets.multiplication = (function() {
  const list = [];
  for (let i = 1; i <= 10; i++) {
    for (let j = 1; j <= 10; j++) {
      const product = i * j;
      list.push({
        en: String(product),
        vi: `${i} × ${j} =`,
        speech: `${i} times ${j} equals ${product}`,
        icon: ""
      });
    }
  }
  return list;
})();

// 4. Division Table (100 items)
window.mathSubsets.division = (function() {
  const list = [];
  for (let i = 1; i <= 10; i++) {
    for (let j = 1; j <= 10; j++) {
      const dividend = i * j;
      list.push({
        en: String(j),
        vi: `${dividend} ÷ ${i} =`,
        speech: `${dividend} divided by ${i} equals ${j}`,
        icon: ""
      });
    }
  }
  return list;
})();

// 5. Fractions and Remainders
window.mathSubsets.fractions_remainders = (function() {
  const list = [];
  for (let divisor = 2; divisor <= 9; divisor++) {
    for (let quotient = 1; quotient <= 9; quotient++) {
      for (let rem = 1; rem < divisor; rem++) {
        const dividend = quotient * divisor + rem;
        list.push({
          vi: `${dividend} / ${divisor} =`,
          en: `${quotient} remainder ${rem}`,
          speech: `${dividend} divided by ${divisor} equals ${quotient} remainder ${rem}`,
          icon: ""
        });
      }
    }
  }
  return list;
})();

// 6. Order of Operations (Exactly 100 items with whole positive integers)
window.mathSubsets.order_of_operations = (function() {
  const list = [];

  // Pattern 1: a + b * c (25 items)
  for (let a = 2; a <= 6; a++) {
    for (let b = 2; b <= 6; b++) {
      const c = 3;
      const ans = a + (b * c);
      list.push({
        vi: `${a} + ${b} × ${c} =`,
        en: String(ans),
        speech: `${a} plus ${b} times ${c} equals ${ans}`,
        icon: ""
      });
    }
  }

  // Pattern 2: (a + b) * c (25 items)
  for (let a = 1; a <= 5; a++) {
    for (let b = 1; b <= 5; b++) {
      const c = 2;
      const ans = (a + b) * c;
      list.push({
        vi: `(${a} + ${b}) × ${c} =`,
        en: String(ans),
        speech: `open parenthesis ${a} plus ${b} close parenthesis times ${c} equals ${ans}`,
        icon: ""
      });
    }
  }

  // Pattern 3: a * b - c (25 items)
  for (let a = 3; a <= 7; a++) {
    for (let b = 3; b <= 7; b++) {
      const c = 4;
      const ans = (a * b) - c;
      list.push({
        vi: `${a} × ${b} - ${c} =`,
        en: String(ans),
        speech: `${a} times ${b} minus ${c} equals ${ans}`,
        icon: ""
      });
    }
  }

  // Pattern 4: a + b / c * d (25 items with clean division)
  for (let d = 2; d <= 6; d++) {
    for (let mult = 1; mult <= 5; mult++) {
      const c = 3;
      const b = mult * c;
      const a = 5;
      const ans = a + ((b / c) * d);
      list.push({
        vi: `${a} + ${b} ÷ ${c} × ${d} =`,
        en: String(ans),
        speech: `${a} plus ${b} divided by ${c} times ${d} equals ${ans}`,
        icon: ""
      });
    }
  }

  return list; // Total: 25 + 25 + 25 + 25 = 100 items
})();