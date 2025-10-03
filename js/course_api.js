class CourseAPI {
    constructor(accessStore, courseStore, priceStore, paymentApi) {
        this.accessStore = accessStore;
        this.courseStore = courseStore;
        this.priceStore = priceStore;
        this.paymentApi = paymentApi;
    }

    getCourse(courseId) {
        return this.courseStore.get(courseId);
    }

    purchaseCourse(userId, courseId) {
        if (this.accessStore.hasAccess(userId, courseId)) {
            throw 'Course has already been purchased.';
        }

        this.accessStore.grantAccess(userId, courseId);
        let course = this.courseStore.get(courseId);

        if (!course.isFree) {
            let price = this.priceStore.get(courseId);
            this.paymentApi.charge(userId, price);
        }

        return true;
    }

    createCourse(courseId, course, price) {
        this.courseStore.set(courseId, course);
        this.priceStore.set(courseId, price);
    }

    getContent(userId, courseId) {
        if (!this.accessStore.hasAccess(userId, courseId)) {
            throw 'User does not have access';
        } else {
            return this.courseStore.get(courseId).content;
        }
    }
}