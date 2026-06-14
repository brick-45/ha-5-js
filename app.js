// 1 Створіть змінну, що симулює вибір варіанта зі списку. Виводьте повідомлення залежно від обраного варіанта: "Кава", "Чай" або "Сік". Використайте switch


var drink = "Чай";

switch(drink) {
    case "Кава":
        console.log("Ви обрали каву")
    break;

    case "Чай":
        console.log("Ви обрали чай")
    break;

    case "Сік":
        console.log("Ви обрали сік")
    break;
    default: 
        console.log("Ви обрали інший напій")
}

// 2 Створіть змінну для зберігання введеного рядка, який може бути днем тижня. Якщо це робочий день — виведіть повідомлення про робочий день, якщо вихідний — про вихідний.

var weekday = "середа";

switch(weekday) {
    case "понеділок":
        console.log("Ви обрали робочий день")
    break;
    
    case "вівторок":
        console.log("Ви обрали робочий день")
    break;

    case "середа":
        console.log("Ви обрали робочий день");
    break;

    case "четвер":
        console.log("Ви обрали робочий день")
    break;

    case "п'ятниця":
        console.log("Ви обрали робочий день")
    break;

    case "субота":
        console.log("Ви обрали вихідний")
    break;

    case "неділя":
        console.log("Ви обрали вихідний")
    break;

    default: 
        console.log("Ви не обрали день")
}

// 3 Створіть змінну для зберігання номера місяця. За номером місяця визначайте пору року і виводьте відповідне повідомлення.

var monthnumber = 11;

switch(monthnumber) {
    case 12:
    case 1:
    case 2:
        console.log("Ви обрали зиму")
    break;

    case 3:
    case 4:
    case 5:
        console.log("Ви обрали весну")
    break;

    case 6:
    case 7:
    case 8:
        console.log("Ви обрали літо")
    break;

    case 9:
    case 10:
    case 11:
        console.log("Ви обрали осінь")
    break;

    default:
        console.log("Ваше чысло не підпадає ні під одну з пір року")
}

// 4 Створіть змінну для зберігання назви кольору. Виводьте повідомлення відповідно до вибраного кольору: якщо "червоний" — "стоп", "зелений" — "йти", "жовтий" — "чекати".

var light = "фіолетовий"

switch(light) {
    case "червоний":
        console.log("стоп")
    break;
    
    case "жовтий":
        console.log("чекай")
    break;

    case "зелений":
        console.log("йди");
    break;

    default:
        console.log("Ти норм? такого кольору в світлофорі немає")
}

// 5 Створіть змінні для зберігання двох чисел та оператора (як у списку select). Виконайте відповідну операцію та виведіть результат. У випадку ділення на нуль — виведіть попередження.

var number1 = 43;
var number2 = 54;
var operator = "-";

switch(operator){
    case "-":
        console.log(number1 - number2)
    break;

    case "+":
        console.log(number1 + number2)
    break;

    case "*":
        console.log(number1 * number2)
    break;

    case "/":
        if(number1 == 0 || number2 == 0) {
            console.log("Неможливо поділити на нуль")
        } else {
            console.log(number1 / number2)
        }
    break;

    default: 
    console.log("Невідомий оператор")
}