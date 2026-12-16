import { Lesson } from './Lesson.js';

export class VideoLesson extends Lesson {
    constructor(title = "Видеоурок", duration = 30, isMandatory = false, isRecorded = true) {
        super(title, duration, isMandatory);
        this._isRecorded = isRecorded;
    }

    get isRecorded() {
        return this._isRecorded;
    }
    set isRecorded(value) {
        this._isRecorded = Boolean(value);
    }

    show() {
        console.log("О видеоуроке");
        console.log(`Название: ${this._title}`);
        console.log(`Длительность: ${this._duration} мин.`);
        console.log(`Обязательный: ${this._isMandatory ? "Да" : "Нет"}`);
        console.log(`Есть запись: ${this._isRecorded ? "Да" : "Нет"}`);
    }

    activateMandatoryMode() {
        console.log("У видеоуроков этот приватный функционал удален.");
    }

    static clone(videoLessonInstance) {
        return new VideoLesson(
            videoLessonInstance.title,
            videoLessonInstance.duration,
            videoLessonInstance.isMandatory,
            videoLessonInstance.isRecorded
        );
    }
}
