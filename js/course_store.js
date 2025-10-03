class CourseStore {
    constructor() {
        this.courseMap = {};
    }

    get(courseId) {
        return this.courseMap[courseId.id];
    }

    set(courseId, course) {
        this.courseMap[courseId.id] = course;
    }
}