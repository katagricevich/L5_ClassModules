import { VideoLesson } from './VideoLesson.js';

const lessons = [
    new VideoLesson("Введение в JavaScript", 45, true, true),
    new VideoLesson("Разбор домашнего задания", 20, false, false)
];

lessons.forEach(lesson => {
    lesson.show();
});

const clonedLesson = VideoLesson.clone(lessons[0]);
console.log("Клон равен оригиналу через === ?", lessons[0] === clonedLesson); // false

const copiedLink = lessons[0].copy();
console.log("Копия ссылки равна оригиналу через === ?", lessons[0] === copiedLink); // true
