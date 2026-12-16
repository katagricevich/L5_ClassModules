export class Lesson {
    constructor(title = "Без названия", duration = 45, isMandatory = false) {
        this._title = title;           
        this._duration = duration;     
        this._isMandatory = isMandatory;
    }

    get title() {
        return this._title;
    }
    set title(value) {
        this._title = value;
    }

    get duration() {
        return this._duration;
    }
    set duration(value) {
        if (value > 0) {
            this._duration = value;
        } else {
            console.log("Ошибка: длительность должна быть больше 0!");
        }
    }

    get isMandatory() {
        return this._isMandatory;
    }
    set isMandatory(value) {
        this._isMandatory = Boolean(value);
    }

    #makeMandatory() {
        this._isMandatory = true;
        console.log(`Урок "${this._title}" теперь обязательный!`);
    }

    activateMandatoryMode() {
        this.#makeMandatory();
    }

    show() {
        console.log("Об уроке");
        console.log(`Название: ${this._title}`);
        console.log(`Длительность: ${this._duration} мин.`);
        console.log(`Обязательный: ${this._isMandatory ? "Да" : "Нет"}`);
    }

    delete() {
        Object.keys(this).forEach(key => {
            delete this[key];
        });
        this.show = () => console.log("Ошибка: этот экземпляр был удален!");
        this.copy = () => console.log("Ошибка: нельзя скопировать удаленный объект!");
        console.log("Экземпляр урока удален.");
    }

    copy() {
        return this;
    }

   
    static clone(lessonInstance) {
        return new Lesson(
            lessonInstance.title,
            lessonInstance.duration,
            lessonInstance.isMandatory
        );
    }
}
