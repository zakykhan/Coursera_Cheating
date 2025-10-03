export class UserId {
    id: string;

    constructor(id) {
        this.id = id;
    }
}

export class Course {
    name: string;
    description: string;
    content: string;
    isFree: boolean;

    constructor(name, description, content, isFree) {
        this.name = name;
        this.description = description;
        this.content = content;
        this.isFree = isFree;
    }
}

export class CourseId {
    id: string;

    constructor(id) {
        this.id = id;
    }
}
