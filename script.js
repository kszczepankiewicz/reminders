const reminderForm = document.getElementById('reminder-form');
const reminderInput = document.getElementById('reminder-input');
const reminderResult = document.getElementById('reminder-result');
const removeLastBtn = document.getElementById('remove-last-btn');

function getReminders() {
    const raw = localStorage.getItem('reminders');
    if (!raw) return [];
    let reminders;
    try {
        reminders = JSON.parse(raw);
    } catch (error) {
        return [];
    }
    if (!Array.isArray(reminders)) return [];
    return reminders;
}
function setReminders(reminder) {
    const reminders = getReminders();
    if (!reminder) {
        if (reminders.length && confirm('Are you sure to remove last?')) {
            reminders.shift();
            updateReminders(reminders);
        }
        return;
    }
    reminders.push(reminder);
    updateReminders(reminders);
}
function updateReminders(reminders) {
    localStorage.setItem('reminders', JSON.stringify(reminders));
    renderReminders(reminders);
}
function renderReminders(reminders) {
    reminderResult.innerHTML = reminders.reverse().map(rem => `<button>${rem}</button>`).join('\n');
}

renderReminders(getReminders());

reminderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const now = new Date();
    setReminders(now.toLocaleTimeString() + ' ' + reminderInput.value);
    reminderInput.value = '';
})
removeLastBtn.addEventListener('click', (e) => {
    setReminders();
})
// function removeAny(id) {}