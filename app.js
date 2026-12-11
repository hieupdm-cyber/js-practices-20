const form = document.getElementById("form")

form.addEventListener("submit", function(e) {
    e.preventDefault()

    const month = document.getElementById("month").value
    const result = document.getElementById("result")

    try {
        result.textContent = checkMonth(month)
    } catch (error) {
        result.textContent = error.message
    }
})

function checkMonth(month) {
   switch (month) { 
    case '1':
    case '3':
    case '5':
    case '7':
    case '8':
    case '10':
    case '12':
        return `Tháng ${month} có 31 ngày.`;
    case '4':
    case '6':
    case '9':
    case '11':
        return `Tháng ${month} có 30 ngày.`;
    case '2':
        return `Tháng ${month} có 28 ngày và 29 ngày vào năm nhuận.`;
    default:
        return "Dữ liệu nhập vào không đúng.";
    }
}