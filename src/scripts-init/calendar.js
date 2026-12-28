/**
 * @description Fullcalendar Plugin Init
 * @see https://fullcalendar.io/docs
 */

import { Calendar } from 'fullcalendar';
import interactionPlugin from 'fullcalendar/interaction';
import dayGridPlugin from 'fullcalendar/daygrid';
import timeGridPlugin from 'fullcalendar/timegrid';
import listPlugin from 'fullcalendar/list';
import classicTheme from 'fullcalendar/themes/classic';

import 'fullcalendar/skeleton.css';
import 'fullcalendar/themes/classic/theme.css';
import 'fullcalendar/themes/classic/palette.css';

// Sample events, written for the week of Sunday, 8 January 2023. moveToThisWeek()
// brings them to the current week; pass your own events to `events` directly.
const sampleEvents = [
  {
    title: 'All Day Event',
    start: '2023-01-01',
  },
  {
    title: 'Long Event',
    start: '2023-01-07',
    end: '2023-01-10'
  },
  {
    groupId: 999,
    title: 'Repeating Event',
    start: '2023-01-09T16:00:00'
  },
  {
    groupId: 999,
    title: 'Repeating Event',
    start: '2023-01-16T16:00:00'
  },
  {
    title: 'Conference',
    start: '2023-01-11',
    end: '2023-01-13'
  },
  {
    title: 'Meeting',
    start: '2023-01-12T10:30:00',
    end: '2023-01-12T12:30:00'
  },
  {
    title: 'Lunch',
    start: '2023-01-12T12:00:00'
  },
  {
    title: 'Meeting',
    start: '2023-01-12T14:30:00'
  },
  {
    title: 'Happy Hour',
    start: '2023-01-12T17:30:00'
  },
  {
    title: 'Dinner',
    start: '2023-01-12T20:00:00'
  },
  {
    title: 'Birthday Party',
    start: '2023-01-13T07:00:00'
  },
  {
    title: 'Click for Google',
    url: 'https://google.com/',
    start: '2023-01-28'
  }
];

const WEEK = 7 * 24 * 60 * 60 * 1000;

// Moves an event by whole weeks, so it stays around today and keeps its weekday.
function moveToThisWeek(event) {
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const weeks = Math.floor((today - Date.UTC(2023, 0, 8)) / WEEK);
  const move = (value) => {
    const day = new Date(Date.parse(value.slice(0, 10)) + weeks * WEEK);
    return day.toISOString().slice(0, 10) + value.slice(10);
  };

  return { ...event, start: move(event.start), ...(event.end && { end: move(event.end) }) };
}

document.addEventListener('DOMContentLoaded', function() {
  const calendarEl = document.getElementById('calendar');

 if (calendarEl != undefined) {
   const calendar = new Calendar(calendarEl, {
     plugins: [ interactionPlugin, dayGridPlugin, timeGridPlugin, listPlugin, classicTheme ],
     headerToolbar: {
       left: 'prev,next today',
       center: 'title',
       right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
     },
     // Classes for the styles in assets/components/calendar/_calendar.scss. FullCalendar puts the first one
     // on the calendar, the "+more" popover and a dragged event, the second one on the popover only.
     scopeClass: 'app-calendar',
     popoverClass: 'app-calendar-popover',
     views: {
       timeGridWeek: { titleFormat: { year: 'numeric', month: 'short', day: 'numeric' } } // "Jan 8 – 14, 2027"
     },
     navLinks: true, // can click day/week names to navigate views
     editable: true,
     dayMaxEvents: true, // allow "more" link when too many events
     events: sampleEvents.map(moveToThisWeek)
   });

   calendar.render();
 }
});