var langOptions = document.getElementById("langs");
var langValue = langOptions.value;
var calendar; // <-- make it accessible

document.addEventListener('DOMContentLoaded', function () {
  var calendarEl = document.getElementById('calendar');

  calendar = new FullCalendar.Calendar(calendarEl, {
    headerToolbar: { center: 'dayGridMonth,dayGridWeek,timeGridDay' },
    initialView: 'dayGridMonth',
    locale: langValue,
    events: [
      {
        "title": "Event 1",
        "start": "2026-01-20T09:00:00"
      },
      {
        "title": "Event 2",
        "start": "2026-01-22",
        "end": "2026-01-24"
      }
    ]
  });

  calendar.render();
});

function changeLang() {
  langValue = langOptions.value;
  calendar.setOption('locale', langValue); // <-- this is what actually updates it
}

langOptions.addEventListener("change", changeLang);
