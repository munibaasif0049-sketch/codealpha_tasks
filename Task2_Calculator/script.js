const screen = document.getElementById('screen');


function appendValue(value) {
    if (screen.value === '0' || screen.value === 'Error') {
        screen.value = value;
    } else {
        screen.value += value;
    }
}


function clearScreen() {
    screen.value = '';
}


function backspace() {
    screen.value = screen.value.slice(0, -1);
}


function calculate() {
    try {
        
        if (screen.value !== '') {
            screen.value = eval(screen.value);
        }
    } catch (error) {
        screen.value = 'Error';
    }
}